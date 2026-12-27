import { useEffect, useRef, useState } from "react";

type Fields = {
  title: string;
  content: string;
  categoryIds: string[];
  coverImageURL: string;
};
type Draft = Partial<Fields> & { photo?: File };
const failure =
  "下書きを保存できません。ブラウザの保存設定と空き容量を確認してください。";

export function usePostDraft(userId?: string) {
  const db = useRef<IDBDatabase | null>(null);
  const [initial, setInitial] = useState<Draft>();
  const [message, setMessage] = useState("");
  const photo = useRef<File | undefined>(undefined);
  const failed = useRef(false);

  function warn() {
    failed.current = true;
    setMessage(failure);
  }

  useEffect(() => {
    if (!userId) return;
    let closed = false;
    function unavailable() {
      if (closed) return;
      warn();
      setInitial({});
    }
    try {
      const request = indexedDB.open("koma-new-post-" + userId, 1);
      request.onupgradeneeded = () => request.result.createObjectStore("draft");
      request.onerror = unavailable;
      request.onsuccess = () => {
        const connection = request.result;
        if (closed) return connection.close();
        db.current = connection;
        const tx = connection.transaction("draft");
        const store = tx.objectStore("draft");
        const fields = store.get("fields");
        const image = store.get("photo");
        tx.onabort = unavailable;
        tx.oncomplete = () => {
          if (closed) return;
          photo.current = image.result;
          setInitial({ ...fields.result, photo: image.result });
          setMessage(
            fields.result || image.result
              ? "このブラウザに保存した下書きを復元しました。"
              : "下書きはこのブラウザに自動保存されます。",
          );
        };
      };
    } catch {
      unavailable();
    }
    return () => {
      closed = true;
      db.current?.close();
      db.current = null;
    };
  }, [userId]);

  // 写真は変更時だけ書き込み、文字入力のたびにコピーしない。
  function write(change: (store: IDBObjectStore) => void) {
    if (!db.current) return;
    try {
      const tx = db.current.transaction("draft", "readwrite");
      change(tx.objectStore("draft"));
      tx.onabort = warn;
      tx.oncomplete = () => {
        if (!failed.current) setMessage("このブラウザに下書きを保存しました。");
      };
    } catch {
      warn();
    }
  }

  function saveFields(form: HTMLFormElement) {
    const values = new FormData(form);
    const photo = values.get("photo");
    const fields: Fields = {
      title: String(values.get("title") ?? ""),
      content: String(values.get("content") ?? ""),
      coverImageURL:
        photo instanceof File && photo.size
          ? ""
          : String(values.get("coverImageURL") ?? ""),
      categoryIds: values.getAll("categoryIds").map(String),
    };
    write((store) => {
      if (
        fields.title ||
        fields.content ||
        fields.categoryIds.length ||
        fields.coverImageURL
      )
        store.put(fields, "fields");
      else store.delete("fields");
    });
  }

  function savePhoto(file?: File) {
    photo.current = file;
    write((store) => (file ? store.put(file, "photo") : store.delete("photo")));
  }

  async function clear() {
    const connection = db.current;
    if (!connection) return false;
    try {
      const tx = connection.transaction("draft", "readwrite");
      tx.objectStore("draft").clear();
      return await new Promise<boolean>((resolve) => {
        tx.oncomplete = () => resolve(true);
        tx.onabort = () => resolve(false);
      });
    } catch {
      return false;
    }
  }
  return { initial, message, saveFields, savePhoto, photo, clear };
}

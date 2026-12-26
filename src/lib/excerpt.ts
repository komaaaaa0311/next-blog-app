import { parseFragment, type DefaultTreeAdapterMap } from "parse5";

function visibleText(node: DefaultTreeAdapterMap["childNode"]): string {
  if ("value" in node) return node.value;
  if (!("tagName" in node)) return "";
  if (["script", "style", "template"].includes(node.tagName)) return "";
  const text = node.childNodes.map(visibleText).join("");
  return /^(p|div|br|li|h[1-6]|blockquote)$/.test(node.tagName)
    ? " " + text + " "
    : text;
}

export function excerpt(content: string) {
  const text = parseFragment(content || "")
    .childNodes.map(visibleText)
    .join("")
    .replace(/\s+/g, " ")
    .trim();
  const chars = Array.from(text);
  return chars.length > 120 ? chars.slice(0, 120).join("") + "…" : text;
}

import styles from "./ComicBackdrop.module.css";

export default function ComicBackdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={styles.sky} />
      <div className={styles.web} />
      <div className={styles.web} />
      <div className={styles.city} />
    </div>
  );
}

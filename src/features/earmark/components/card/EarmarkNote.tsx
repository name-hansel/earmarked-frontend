import styles from "./EarmarkNote.module.css";
import type {Earmark} from "../../api/earmark.ts";

export default function EarmarkNote({earmark}: {
    earmark: Earmark
}) {
    if (earmark.note == null) {
        return null;
    }

    return <section className={styles.note}>
        <h2 className={styles.title}>Your note</h2>
        <p className={styles.text}>{earmark.note}</p>
    </section>
}
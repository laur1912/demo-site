import type { Metadata } from "next";
import Link from "next/link";
import { examples, gallery } from "@/lib/gallery";
import styles from "@/components/gallery/gallery.module.css";

export const metadata: Metadata = {
  title: { absolute: gallery.name },
};

// Gallery index: one card per example page, each with its own brand.
export default function GalleryIndex() {
  return (
    <main className={styles.index}>
      <div className={styles.inner} style={{ display: "block" }}>
        <h1>{gallery.name}</h1>
        <p>{gallery.blurb}</p>
        <ul className={styles.grid}>
          {examples.map((e) => (
            <li key={e.href}>
              <Link href={e.href} className={styles.card}>
                <b>{e.title}</b>
                <span>{e.brand}</span>
                {e.note ? <span>{e.note}</span> : null}
                <code>{e.href}</code>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

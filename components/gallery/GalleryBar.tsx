import Link from "next/link";
import { examples, gallery } from "@/lib/gallery";
import styles from "./gallery.module.css";

// Slim, brand-neutral strip above every example. It scrolls away with the page,
// so each example's own header and sticky elements work as designed.
export function GalleryBar() {
  return (
    <div className={styles.bar} data-gallery-bar>
      <div className={styles.inner}>
        <Link href="/" className={styles.home}>
          {gallery.name}
        </Link>
        <details className={styles.menu}>
          <summary>
            Examples <span aria-hidden="true">({examples.length})</span>
          </summary>
          <ul>
            {examples.map((e) => (
              <li key={e.href}>
                <Link href={e.href}>
                  <span>{e.title}</span>
                  <small>{e.brand}</small>
                </Link>
              </li>
            ))}
            <li className={styles.all}>
              <Link href="/">All examples</Link>
            </li>
          </ul>
        </details>
      </div>
    </div>
  );
}

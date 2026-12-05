import Image from "next/image";
import Link from "next/link";
import { examples } from "@/lib/gallery";
import { lmrFontVars } from "@/lib/lmr-fonts";
import styles from "./gallery.module.css";

// Slim LMR strip above every example. It scrolls away with the page, so each
// example's own header and sticky elements work as designed.
export function GalleryBar() {
  return (
    <div className={`${styles.bar} ${lmrFontVars}`} data-gallery-bar>
      <div className={styles.inner}>
        <Link href="/" className={styles.home} >
          <Image src="/brand/lmr-logo.png" alt="LMR Digital Marketing" width={315} height={119} className={styles.logo} priority />
          <span className={styles.homeText}>2027 website examples</span>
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
              <Link href="/#examples">All examples</Link>
            </li>
          </ul>
        </details>
      </div>
    </div>
  );
}

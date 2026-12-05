import type { Post } from "../posts/types";

// Post image: the Unsplash photo when the post has one, otherwise the drawn art.
export function HeroImage({ post, label, eager = false, credit = false }: { post: Post; label: string; eager?: boolean; credit?: boolean }) {
  if (!post.photo) return <HeroArt kind={post.art} label={label} />;
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="sb-art sb-photo"
      src={`${post.photo.src}?w=1200&h=880&fit=crop&q=70&auto=format`}
      srcSet={`${post.photo.src}?w=600&h=440&fit=crop&q=70&auto=format 600w, ${post.photo.src}?w=1200&h=880&fit=crop&q=70&auto=format 1200w`}
      sizes="(min-width: 900px) 560px, 100vw"
      width={600}
      height={440}
      alt={label}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
  if (!credit) return img;
  return (
    <figure className="sb-figure">
      {img}
      <figcaption>
        Photo:{" "}
        <a href={post.photo.creditUrl} target="_blank" rel="noopener">
          {post.photo.credit} on Unsplash
        </a>
      </figcaption>
    </figure>
  );
}

// Brand illustrations drawn in SVG so posts need no stock photos.
export function HeroArt({ kind, label }: { kind: Post["art"]; label: string }) {
  return (
    <svg className="sb-art" viewBox="0 0 600 440" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
      <rect width="600" height="440" rx="28" fill="var(--sb-sea)" />
      {kind === "orbit" && <Orbit />}
      {kind === "cradle" && <Cradle />}
      {kind === "ripple" && <Ripple />}
    </svg>
  );
}

function Orbit() {
  return (
    <g>
      <circle cx="300" cy="220" r="150" fill="none" stroke="var(--sb-ink)" strokeOpacity=".18" strokeWidth="2" strokeDasharray="4 10" />
      <circle cx="300" cy="220" r="96" fill="none" stroke="var(--sb-ink)" strokeOpacity=".18" strokeWidth="2" />
      <circle cx="230" cy="214" r="64" fill="var(--sb-sand)" />
      <circle cx="380" cy="226" r="54" fill="var(--sb-brick)" fillOpacity=".9" />
      <rect x="352" y="198" width="56" height="56" rx="14" fill="none" stroke="var(--sb-sand)" strokeWidth="4" />
      <circle cx="371" cy="222" r="5" fill="var(--sb-sand)" />
      <circle cx="389" cy="222" r="5" fill="var(--sb-sand)" />
      <path d="M212 220c8 12 28 12 36 0" stroke="var(--sb-ink)" strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="214" cy="198" r="5" fill="var(--sb-ink)" />
      <circle cx="246" cy="198" r="5" fill="var(--sb-ink)" />
      <path d="M296 160c20-16 44-16 60 0" stroke="var(--sb-butter)" strokeWidth="6" fill="none" strokeLinecap="round" />
      <circle cx="470" cy="100" r="10" fill="var(--sb-butter)" />
      <circle cx="120" cy="330" r="7" fill="var(--sb-brick)" />
    </g>
  );
}

function Cradle() {
  return (
    <g>
      <circle cx="430" cy="120" r="56" fill="var(--sb-butter)" />
      <path d="M0 330 Q150 280 300 330 T600 330 V440 H0Z" fill="var(--sb-ink)" fillOpacity=".12" />
      <path d="M0 370 Q150 330 300 370 T600 370 V440 H0Z" fill="var(--sb-ink)" fillOpacity=".18" />
      <path d="M170 250a130 130 0 0 0 260 0" fill="var(--sb-sand)" />
      <circle cx="300" cy="210" r="46" fill="var(--sb-brick)" />
      <path d="M232 250c30 40 106 40 136 0" stroke="var(--sb-ink)" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M286 206c4 6 24 6 28 0" stroke="var(--sb-sand)" strokeWidth="5" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Ripple() {
  return (
    <g fill="none" strokeLinecap="round">
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx="300" cy="220" r={40 + i * 36} stroke="var(--sb-ink)" strokeOpacity={0.28 - i * 0.045} strokeWidth="3" />
      ))}
      <path
        d="M60 220h90l14-40 18 90 18-120 18 140 16-80 12 10h308"
        stroke="var(--sb-brick)"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <circle cx="300" cy="220" r="22" fill="var(--sb-butter)" stroke="none" />
    </g>
  );
}

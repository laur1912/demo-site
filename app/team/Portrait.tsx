import type { Clinician } from "./data";

// Stock photos (Unsplash License), hotlinked per Unsplash guidelines so the
// photographer's view counts. Unsplash crops to the face and resizes for us.
const src = (id: string, w: number) =>
  `https://images.unsplash.com/${id}?w=${w}&h=${Math.round(w * 1.1)}&fit=crop&crop=faces&q=70&auto=format`;

export function Portrait({
  c,
  alt,
  sizes = "(max-width: 600px) 92vw, 300px",
  eager = false,
  className,
}: {
  c: Clinician;
  alt: string;
  sizes?: string;
  eager?: boolean;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={src(c.photo.id, 480)}
      srcSet={[240, 480, 720].map((w) => `${src(c.photo.id, w)} ${w}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      width={480}
      height={528}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

export function PhotoCredit({ c }: { c: Clinician }) {
  return (
    <>
      Stock photo by{" "}
      <a href={c.photo.creditUrl} target="_blank" rel="noopener noreferrer">
        {c.photo.credit}
      </a>{" "}
      on Unsplash
    </>
  );
}

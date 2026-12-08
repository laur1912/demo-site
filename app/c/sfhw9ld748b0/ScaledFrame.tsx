"use client";

import { useEffect, useRef, useState } from "react";

// Shows a page at desktop width (1440px), scaled down to fit its box.
export function ScaledFrame({ src, title }: { src: string; title: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.4);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / 1440));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="avc-frame" ref={box}>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        style={{ width: 1440, height: `${100 / scale}%`, transform: `scale(${scale})` }}
      />
    </div>
  );
}

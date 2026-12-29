import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Video, Shot } from "../data/site";
import { mediaUrl } from "../data/media";

export function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  style?: CSSProperties;
}) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`rv ${seen ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </div>
  );
}

export function Words({ a, b, className = "" }: { a: string; b?: string; className?: string }) {
  const [ref, seen] = useInView<HTMLHeadingElement>(0.3);
  let n = 0;
  const split = (text: string, cls = "") =>
    text
      .split(" ")
      .filter(Boolean)
      .map((w) => (
        <span key={`${cls}-${n}`} className={`w ${cls}`} style={{ transitionDelay: `${n++ * 55}ms` }}>
          {w}{" "}
        </span>
      ));
  return (
    <h2 ref={ref} className={`words ${seen ? "in" : ""} ${className}`}>
      {split(a)}
      {b && split(b, "dim")}
    </h2>
  );
}

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [ref, seen] = useInView<HTMLSpanElement>(0.4);
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1600);
      setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return (
    <span ref={ref}>
      {val.toLocaleString("fr-FR")}
      {suffix}
    </span>
  );
}

export const Arrow = () => <span className="arr">↗</span>;

export function embedUrl(v: Video) {
  if (v.provider === "vimeo")
    return `https://player.vimeo.com/video/${v.id}?dnt=1&title=0&byline=0&portrait=0&playsinline=1`;
  if (v.provider === "wistia") return `https://fast.wistia.net/embed/iframe/${v.id}`;
  return `https://www.youtube.com/embed/${v.id}?rel=0&playsinline=1`;
}

export function Embed({ v }: { v: Video }) {
  return (
    <div className="media" style={{ aspectRatio: `${v.w} / ${v.h}` }}>
      <iframe
        src={embedUrl(v)}
        title={v.title}
        loading="lazy"
        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
        allowFullScreen
      />
    </div>
  );
}

export function VideoCard({ v, caption = true }: { v: Video; caption?: boolean }) {
  const portrait = v.h > v.w;
  return (
    <article className={`vcard ${portrait ? "portrait" : "landscape"}`}>
      <Embed v={v} />
      {caption && (
        <div className="vcap">
          <div>
            <b>{v.title}</b>
            {v.note && <small>{v.note}</small>}
          </div>
          {v.tag && <span className="vtag">{v.tag}</span>}
        </div>
      )}
    </article>
  );
}

export function Lightbox({ item, onClose }: { item: Shot | { src: string; label: string } | null; onClose: () => void }) {
  useEffect(() => {
    if (!item) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [item, onClose]);
  if (!item) return null;
  return (
    <div className="glb" onClick={onClose} role="dialog" aria-modal="true">
      <button className="x" onClick={onClose} aria-label="Fermer">
        ✕
      </button>
      <img src={item.src} alt={item.label} />
      <div className="cap">{item.label}</div>
    </div>
  );
}

/** Aperçu vidéo (lecture auto quand visible) ou image */
export function PreviewMedia({ file, type, alt }: { file: string; type: "video" | "image"; alt: string }) {
  const src = mediaUrl(file);
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  if (type === "video")
    return <video ref={ref} className="pmedia" src={src} muted loop playsInline preload="metadata" aria-label={alt} />;
  return <img className="pmedia" src={src} alt={alt} loading="lazy" />;
}

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { img } from "../content/images.js";
import { Reveal } from "./ui/Reveal.jsx";
import "./Gallery.css";

const items = [
  { src: img.gal1, w: 1, h: 1.25, tilt: -1.2, alt: "Detalle de brasa y tomate." },
  { src: img.gal2, w: 1.3, h: 1, tilt: 1, alt: "Plato terminado en vajilla oscura." },
  { src: img.gal3, w: 0.9, h: 1.2, tilt: -0.6, alt: "Textura de ingrediente curado." },
  { src: img.gal4, w: 1.1, h: 1.35, tilt: 1.5, alt: "Momento de servicio." },
  { src: img.gal5, w: 1.4, h: 0.9, tilt: -1.6, alt: "Recorte editorial del plato." },
  { src: img.gal6, w: 1, h: 1.3, tilt: 0.8, alt: "Primer plano de la emulsión." },
];

export function Gallery() {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((v) => (v + 1) % items.length);
      if (e.key === "ArrowLeft") setOpen((v) => (v - 1 + items.length) % items.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <section className="gallery" aria-labelledby="gallery-title">
      <div className="gallery__head">
        <Reveal as="span" className="eyebrow">05 — Galería</Reveal>
        <Reveal as="h2" id="gallery-title" className="gallery__title" delay={1}>
          Instantes.
        </Reveal>
      </div>

      <div className="gallery__mosaic">
        {items.map((it, i) => (
          <motion.button
            key={i}
            className="gallery__item"
            style={{
              gridColumn: `span ${Math.ceil(it.w * 2)}`,
              gridRow: `span ${Math.ceil(it.h * 2)}`,
              "--tilt": `${it.tilt}deg`,
            }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.1 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => setOpen(i)}
            aria-label={`Ampliar imagen: ${it.alt}`}
          >
            <img src={it.src} alt={it.alt} loading="lazy" decoding="async" />
            <span className="gallery__item-overlay" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M8 3H3v5M3 16v5h5M16 3h5v5M21 16v5h-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Imagen ampliada: ${items[open].alt}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setOpen(null)}
          >
            <button
              className="lightbox__close"
              aria-label="Cerrar"
              onClick={(e) => { e.stopPropagation(); setOpen(null); }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
            <motion.img
              key={open}
              src={items[open].src.replace("w=1400", "w=2200")}
              alt={items[open].alt}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            />
            <div className="lightbox__nav">
              <button
                aria-label="Imagen anterior"
                onClick={(e) => { e.stopPropagation(); setOpen((v) => (v - 1 + items.length) % items.length); }}
              >
                ← anterior
              </button>
              <span>{String(open + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
              <button
                aria-label="Imagen siguiente"
                onClick={(e) => { e.stopPropagation(); setOpen((v) => (v + 1) % items.length); }}
              >
                siguiente →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

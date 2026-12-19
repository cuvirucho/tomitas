import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { closing } from "../content/dish.js";
import { img } from "../content/images.js";
import { Reveal } from "./ui/Reveal.jsx";
import { MagneticButton } from "./ui/MagneticButton.jsx";
import "./Closing.css";

export function Closing() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);

  return (
    <section id="reserva" className="closing" ref={ref} aria-labelledby="closing-title">
      <div className="closing__image">
        <motion.img
          src={img.closing}
          alt="Primer plano final del Corazón de Huerta."
          style={{ scale: imgScale }}
          loading="lazy"
        />
        <div className="closing__vignette" aria-hidden="true" />
      </div>

      <div className="closing__content">
        <Reveal as="span" className="eyebrow">Epílogo</Reveal>
        <Reveal as="h2" id="closing-title" className="closing__phrase" delay={1}>
          “{closing.phrase}”
        </Reveal>

        <Reveal className="closing__cta" delay={2}>
          <MagneticButton as="a" href="mailto:reservas@cheftomitas.demo" className="magnetic--solid">
            {closing.ctaPrimary}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14m0 0l-6-6m6 6l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </MagneticButton>
          <a className="closing__back" href="#top">{closing.ctaSecondary}</a>
        </Reveal>

        <Reveal as="footer" className="closing__footer" delay={3}>
          <span>Experiencia de demostración — Chef Tomitas · MMXXVI</span>
          <span className="closing__footer-dot" aria-hidden="true" />
          <span>Fotografía: Unsplash (placeholder editorial)</span>
        </Reveal>
      </div>
    </section>
  );
}

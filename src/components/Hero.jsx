import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { dish } from "../content/dish.js";
import { MagneticButton } from "./ui/MagneticButton.jsx";
import "./Hero.css";

const EASE = [0.22, 1, 0.36, 1];

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-24%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section id="top" className="hero" ref={ref} aria-label="Portada">
      <motion.div
        className="hero__image"
        initial={{ clipPath: "inset(14% 14% 14% 14%)", opacity: 0.4 }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
        transition={{ duration: 1.8, ease: EASE, delay: 0.2 }}
        style={{ y: imgY, scale: imgScale }}
      >
        <img
          src={dish.heroImage}
          alt="Primer plano del plato Corazón de Huerta: tomate rustido a la brasa coronado con emulsión ahumada."
          fetchpriority="high"
          decoding="async"
        />
        <div className="hero__vignette" aria-hidden="true" />
        <div className="hero__grain noise" aria-hidden="true" />
      </motion.div>

      <motion.div className="hero__content" style={{ y: textY, opacity: textOpacity }}>
        <motion.span
          className="hero__eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.6 }}
        >
          Un plato. Una memoria.
        </motion.span>

        <h1 className="hero__title">
          {dish.name.split(" ").map((word, i) => (
            <span key={i} className="hero__word-wrap">
              <motion.span
                className="hero__word"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.7 + i * 0.12 }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="hero__meta">
          <motion.p
            className="hero__tagline"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.1 }}
          >
            {dish.tagline}
          </motion.p>

          <motion.p
            className="hero__intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.25 }}
          >
            {dish.intro}
          </motion.p>
        </div>

        <motion.div
          className="hero__cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 1.4 }}
        >
          <MagneticButton as="a" href="#plato">
            Descubrir la historia
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 5v14m0 0l-6-6m6 6l6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </MagneticButton>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero__sidelabel"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.8 }}
      >
        <span>Experiencia de demostración</span>
        <span className="hero__sidelabel-year">MMXXVI</span>
      </motion.div>

      <motion.div
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        aria-hidden="true"
      >
        <span>Desplazar</span>
        <span className="hero__scroll-line" />
      </motion.div>
    </section>
  );
}

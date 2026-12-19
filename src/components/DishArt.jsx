import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { artSection, dish } from "../content/dish.js";
import { img } from "../content/images.js";
import { Reveal } from "./ui/Reveal.jsx";
import { ImagePlate } from "./ui/ImagePlate.jsx";
import "./DishArt.css";

export function DishArt() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yMain = useTransform(scrollYProgress, [0, 1], ["-4%", "10%"]);
  const yDetail1 = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const yDetail2 = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const yDetail3 = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  return (
    <section id="plato" className="art" ref={ref} aria-labelledby="art-title">
      <div className="art__head">
        <Reveal as="span" className="eyebrow">01 — El plato como obra</Reveal>
        <Reveal as="h2" id="art-title" className="art__title" delay={1}>
          Una liturgia <em>íntima</em>
          <br />
          en torno a un fruto humilde.
        </Reveal>
      </div>

      <div className="art__grid">
        <motion.figure className="art__main" style={{ y: yMain }}>
          <ImagePlate
            src={img.dishMain}
            alt="Composición cenital del plato terminado sobre vajilla oscura."
            ratio="4 / 5"
          />
        </motion.figure>

        <div className="art__copy">
          <Reveal as="p" className="art__lead">
            <span className="art__dropcap">{artSection.dropcap}</span>
            {artSection.lead}
          </Reveal>
          <Reveal as="p" className="art__para" delay={1}>
            {artSection.paragraph}
          </Reveal>

          <Reveal className="art__techniques" delay={2}>
            <span className="eyebrow">Técnica</span>
            <ol>
              {artSection.techniques.map((t, i) => (
                <li key={i}>
                  <span className="art__tech-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="art__tech-text">{t}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>

      <div className="art__details">
        {artSection.details.map((d, i) => (
          <motion.figure
            key={d.label}
            className={`art__detail art__detail--${i + 1}`}
            style={{ y: [yDetail1, yDetail2, yDetail3][i] }}
          >
            <ImagePlate src={d.img} alt={`${d.label} — ${d.note}`} ratio="3 / 4" />
            <figcaption>
              <span className="eyebrow">{`0${i + 1}`}</span>
              <span className="art__detail-label">{d.label}</span>
              <span className="art__detail-note">{d.note}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>

      <Reveal as="p" className="art__closing">
        <em>{dish.name}</em> — se sirve sin cubiertos. Con los dedos, como se partía el pan en casa.
      </Reveal>
    </section>
  );
}

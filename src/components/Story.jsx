import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { story } from "../content/dish.js";
import { Reveal } from "./ui/Reveal.jsx";
import { ImagePlate } from "./ui/ImagePlate.jsx";
import "./Story.css";

export function Story() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const asideY = useTransform(scrollYProgress, [0, 1], ["5%", "-15%"]);
  const asideRot = useTransform(scrollYProgress, [0, 1], [-2, 1]);

  return (
    <section id="historia" className="story" ref={ref} aria-labelledby="story-title">
      <div className="story__inner">
        <header className="story__head">
          <Reveal as="span" className="eyebrow">03 — {story.eyebrow}</Reveal>
          <Reveal as="h2" id="story-title" className="story__title" delay={1}>
            {story.title}
          </Reveal>
        </header>

        <article className="story__article">
          {story.paragraphs.slice(0, 2).map((p, i) => (
            <Reveal as="p" key={`a${i}`} className="story__para" delay={i}>
              {p}
            </Reveal>
          ))}

          <Reveal as="blockquote" className="story__pullquote" delay={1.5}>
            <span className="story__quote-mark" aria-hidden="true">“</span>
            {story.pullquote}
          </Reveal>

          {story.paragraphs.slice(2).map((p, i) => (
            <Reveal as="p" key={`b${i}`} className="story__para" delay={i}>
              {p}
            </Reveal>
          ))}
        </article>

        <motion.aside
          className="story__aside"
          style={{ y: asideY, rotate: asideRot }}
          aria-hidden="true"
        >
          <ImagePlate src={story.aside.img} alt="" ratio="3 / 4" />
          <figcaption>{story.aside.caption}</figcaption>
        </motion.aside>
      </div>
    </section>
  );
}

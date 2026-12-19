import { creators } from "../content/dish.js";
import { Reveal } from "./ui/Reveal.jsx";
import { ImagePlate } from "./ui/ImagePlate.jsx";
import "./Creators.css";

export function Creators() {
  return (
    <section id="creadores" className="creators" aria-labelledby="creators-title">
      <div className="creators__head">
        <Reveal as="span" className="eyebrow">04 — Los creadores</Reveal>
        <Reveal as="h2" id="creators-title" className="creators__title" delay={1}>
          Las manos <em>detrás</em> del fuego.
        </Reveal>
        <Reveal as="span" className="demo-tag" delay={2}>
          Contenido de demostración
        </Reveal>
      </div>

      <div className="creators__list">
        {creators.map((c, i) => (
          <article key={c.nameLast} className={`creator creator--${i % 2 === 0 ? "left" : "right"}`}>
            <Reveal className="creator__photo">
              <ImagePlate
                src={c.img}
                alt={`Retrato editorial de demostración — ${c.nameFirst} ${c.nameLast}.`}
                ratio="3 / 4"
              />
              <span className="creator__badge">
                <span>Demo</span>
                <span className="creator__badge-num">0{i + 1}</span>
              </span>
            </Reveal>

            <div className="creator__body">
              <Reveal as="span" className="creator__role" delay={1}>
                {c.role}
              </Reveal>
              <Reveal as="h3" className="creator__name" delay={1.5}>
                <span>{c.nameFirst}</span>
                <span className="creator__name-last">{c.nameLast}</span>
              </Reveal>

              <Reveal as="p" className="creator__about" delay={2}>
                {c.about}
              </Reveal>

              <Reveal as="blockquote" className="creator__quote" delay={2.5}>
                {c.quote}
              </Reveal>

              <Reveal as="p" className="creator__philosophy" delay={3}>
                <span className="eyebrow">Filosofía</span>
                {c.philosophy}
              </Reveal>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

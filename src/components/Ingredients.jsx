import { ingredients } from "../content/dish.js";
import { Reveal } from "./ui/Reveal.jsx";
import "./Ingredients.css";

export function Ingredients() {
  return (
    <section id="ingredientes" className="ing" aria-labelledby="ing-title">
      <div className="ing__head">
        <Reveal as="span" className="eyebrow">02 — Ingredientes</Reveal>
        <Reveal as="h2" id="ing-title" className="ing__title" delay={1}>
          Cinco gestos.<br />
          Nada más.
        </Reveal>
        <Reveal as="p" className="ing__sub" delay={2}>
          Cada elemento se escogió por lo que significa, no por lo que añade. El plato se sostiene en una sola línea: la del tomate. Todo lo demás acompaña, como se acompaña un silencio.
        </Reveal>
      </div>

      <ul className="ing__list">
        {ingredients.map((ing, i) => (
          <li key={ing.name} className="ing__row" style={{ "--i": i }}>
            <Reveal className="ing__row-inner" delay={i * 0.6}>
              <span className="ing__roman">{ing.roman}</span>
              <figure className="ing__photo">
                <img src={ing.img} alt={ing.name} loading="lazy" decoding="async" />
              </figure>
              <h3 className="ing__name">{ing.name}</h3>
              <p className="ing__note">{ing.note}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

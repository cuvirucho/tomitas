import { useEffect, useState } from "react";
import "./Nav.css";

const links = [
  { href: "#plato", label: "El plato" },
  { href: "#ingredientes", label: "Ingredientes" },
  { href: "#historia", label: "Historia" },
  { href: "#creadores", label: "Creadores" },
  { href: "#reserva", label: "Reserva" },
];

export function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${solid ? "is-solid" : ""} ${open ? "is-open" : ""}`}>
      <div className="nav__inner">
        <a href="#top" className="nav__logo" aria-label="Chef Tomitas, inicio">
          <span className="nav__logo-mark">T</span>
          <span className="nav__logo-word">Tomitas</span>
        </a>

        <nav className="nav__links" aria-label="Secciones">
          {links.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>

        <button
          className="nav__burger"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-nav" className="nav__mobile" hidden={!open}>
        {links.map((l, i) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ transitionDelay: `${i * 60}ms` }}>
            <span className="nav__mobile-num">0{i + 1}</span>
            {l.label}
          </a>
        ))}
      </div>
    </header>
  );
}

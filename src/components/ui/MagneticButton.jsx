import { useRef, useState } from "react";
import { motion } from "framer-motion";
import "./MagneticButton.css";

export function MagneticButton({
  children,
  as = "button",
  href,
  radius = 90,
  strength = 0.35,
  className = "",
  ...rest
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist < radius) {
      setOffset({ x: dx * strength, y: dy * strength });
    } else {
      setOffset({ x: 0, y: 0 });
    }
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  const Comp = as === "a" ? motion.a : motion.button;

  return (
    <Comp
      ref={ref}
      href={href}
      className={`magnetic ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 200, damping: 20, mass: 0.5 }}
      {...rest}
    >
      <span className="magnetic__inner">{children}</span>
    </Comp>
  );
}

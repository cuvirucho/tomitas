import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

const variants = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1, delay: i * 0.1, ease: EASE },
  }),
};

export function Reveal({
  children,
  as = "div",
  delay = 0,
  amount = 0.25,
  className,
  style,
  ...rest
}) {
  const Comp = motion[as] ?? motion.div;
  return (
    <Comp
      className={className}
      style={style}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      custom={delay}
      variants={variants}
      {...rest}
    >
      {children}
    </Comp>
  );
}

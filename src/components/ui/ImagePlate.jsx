import { useState } from "react";
import "./ImagePlate.css";

export function ImagePlate({
  src,
  alt = "",
  ratio = "3 / 4",
  width,
  height,
  className = "",
  priority = false,
  style,
  children,
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <figure
      className={`plate ${loaded ? "is-loaded" : ""} ${className}`}
      style={{ aspectRatio: ratio, ...style }}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchpriority={priority ? "high" : "auto"}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        draggable="false"
      />
      <span className="plate__grain" aria-hidden="true" />
      {children}
    </figure>
  );
}

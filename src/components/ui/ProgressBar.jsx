import { useScrollProgress } from "../../hooks/useScrollProgress.js";
import "./ProgressBar.css";

export function ProgressBar() {
  const progress = useScrollProgress();
  return (
    <div className="progressbar" aria-hidden="true">
      <div className="progressbar__fill" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}

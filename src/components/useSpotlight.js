import { useEffect } from "react";

/**
 * One global pointer listener that feeds the cursor position into any
 * element with the `.spotlight` class (as --mx / --my CSS variables).
 * The glow itself is drawn in index.css, so cards stay plain markup.
 */
export default function useSpotlight() {
  useEffect(() => {
    if (window.matchMedia?.("(hover: none)").matches) return;

    let frame = 0;
    let lastEvent = null;

    const apply = () => {
      frame = 0;
      const target = lastEvent?.target;
      if (!(target instanceof Element)) return;
      const card = target.closest(".spotlight");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${lastEvent.clientX - rect.left}px`);
      card.style.setProperty("--my", `${lastEvent.clientY - rect.top}px`);
    };

    const onMove = (e) => {
      lastEvent = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);
}

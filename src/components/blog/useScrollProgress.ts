import { useLayoutEffect, type RefObject } from "react";

/** Drives the animation in Article.module.css. */
export function useScrollProgress(ref: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const update = () => {
      const $el = ref.current;
      if ($el == null) {
        return;
      }

      const halfScreen = window.innerHeight / 2;
      const progress = Math.min(1, Math.max(0, window.scrollY / halfScreen));

      $el.style.setProperty("--progress", String(progress));
      $el.toggleAttribute("data-scrolled", progress >= 0.5);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ref]);
}

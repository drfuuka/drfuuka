import { useEffect, useState, type RefObject } from "react";

/**
 * True once the element has come within `margin` of the viewport.
 *
 * Images clipped down to nothing never count as visible, so the browser's own
 * lazy loading skips them for good. Anything revealed by a wipe needs this.
 */
export function useNear(ref: RefObject<Element | null>, margin = "150% 0px") {
  const [near, setNear] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        watcher.disconnect();
      },
      { rootMargin: margin }
    );
    watcher.observe(element);
    return () => watcher.disconnect();
  }, [ref, margin]);

  return near;
}

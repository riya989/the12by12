import { useEffect, useRef, useState } from "react";

export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsVisible(true);
      return;
    }

    const revealIfInView = () => {
      const rect = element.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 160 && rect.bottom >= -160) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfInView()) {
      return;
    }

    let observer: IntersectionObserver | null = null;
    const cleanup = () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };

    const onScroll = () => {
      if (revealIfInView()) {
        cleanup();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setIsVisible(true);
              cleanup();
            }
          }
        },
        { threshold: 0, rootMargin: "160px 0px 160px 0px" }
      );
      observer.observe(element);
    }

    return cleanup;
  }, []);

  return { ref, isVisible };
}

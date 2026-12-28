import { useEffect, useRef, useState } from "react";
import { anim } from "@/styles/theme";

const { spring: SP, duration: D } = anim;

export function useInView(threshold = 0.08) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [threshold]);

  return { ref, visible };
}

export const fadeUp = (
  v: boolean,
  delay = 0,
  dur = D,
): React.CSSProperties => ({
  opacity: v ? 1 : 0,
  transform: v ? "translateY(0) scale(1)" : "translateY(52px) scale(0.97)",
  transition: `opacity ${dur}ms ${SP} ${delay}ms, transform ${dur}ms ${SP} ${delay}ms`,
});

export const fadeLeft = (
  v: boolean,
  delay = 0,
  dur = D,
): React.CSSProperties => ({
  opacity: v ? 1 : 0,
  transform: v ? "translateX(0)" : "translateX(-60px)",
  transition: `opacity ${dur}ms ${SP} ${delay}ms, transform ${dur}ms ${SP} ${delay}ms`,
});

export const fadeRight = (
  v: boolean,
  delay = 0,
  dur = D,
): React.CSSProperties => ({
  opacity: v ? 1 : 0,
  transform: v ? "translateX(0)" : "translateX(60px)",
  transition: `opacity ${dur}ms ${SP} ${delay}ms, transform ${dur}ms ${SP} ${delay}ms`,
});

export const fadeScale = (
  v: boolean,
  delay = 0,
  dur = D,
): React.CSSProperties => ({
  opacity: v ? 1 : 0,
  transform: v ? "scale(1)" : "scale(0.88)",
  transition: `opacity ${dur}ms ${SP} ${delay}ms, transform ${dur}ms ${SP} ${delay}ms`,
});

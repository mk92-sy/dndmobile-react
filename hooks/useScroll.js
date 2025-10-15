// hooks/useScroll.ts
import { useEffect, useState } from "react";

export function useScroll(delta = 5) {
  const [scrollTop, setScrollTop] = useState(0);
  const [scrollDirection, setScrollDirection] = useState(null);

  useEffect(() => {
    let lastScrollTop = window.scrollY;

    const handleScroll = () => {
      const currentTop = window.scrollY;
      setScrollTop(currentTop);

      if (Math.abs(currentTop - lastScrollTop) <= delta) return;

      setScrollDirection(currentTop > lastScrollTop ? "down" : "up");
      lastScrollTop = currentTop;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [delta]);

  return { scrollTop, scrollDirection };
}

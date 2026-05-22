"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardSliderProps = {
  children: ReactNode;
  listId?: string;
  className?: string;
};

const getScrollStep = (containerWidth: number): number => {
  if (containerWidth > 1024) {
    return 725;
  }
  if (containerWidth > 680) {
    return 600;
  }
  return 300;
};

export const CardSlider = ({
  children,
  listId = "sliderList",
  className = "",
}: CardSliderProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const cards = listRef.current?.querySelectorAll("[data-card]");
      if (!cards?.length) {
        return;
      }

      gsap.from(cards, {
        opacity: 0,
        y: 24,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
      });
    },
    { scope: containerRef, dependencies: [children] },
  );

  const handleScroll = (direction: "next" | "prev") => {
    const list = listRef.current;
    const container = containerRef.current;
    if (!list || !container) {
      return;
    }

    const step = getScrollStep(container.offsetWidth);
    list.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <div ref={containerRef} className={cn("slideshow__container", className)}>
      <ul id={listId} ref={listRef} className="card__container">
        {children}
      </ul>
      <button
        type="button"
        aria-label="Previous slide"
        className="slideshow__arrow--previus"
        onClick={() => handleScroll("prev")}
      >
        ❮
      </button>
      <button
        type="button"
        aria-label="Next slide"
        className="slideshow__arrow--next"
        onClick={() => handleScroll("next")}
      >
        ❯
      </button>
    </div>
  );
};

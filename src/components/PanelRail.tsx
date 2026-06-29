"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type PanelRailProps<T> = {
  items: T[];
  ariaLabel?: string;
  railClassName?: string;
  cardClassName?: string | ((item: T, index: number) => string);
  renderCard: (item: T, index: number, active: boolean) => ReactNode;
};

export default function PanelRail<T>({
  items,
  ariaLabel,
  railClassName = "",
  cardClassName = "",
  renderCard,
}: PanelRailProps<T>) {
  const railRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const interactingRef = useRef(false);
  const interactionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scrollCardIntoView = useCallback((index: number) => {
    const rail = railRef.current;
    const card = cardRefs.current[index];
    if (!rail || !card) return;
    const railRect = rail.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const cardCenter =
      cardRect.left + cardRect.width / 2 - railRect.left + rail.scrollLeft;
    const targetScroll = cardCenter - railRect.width / 2;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    rail.scrollTo({
      left: targetScroll,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, []);

  const activate = useCallback(
    (index: number, userInitiated: boolean) => {
      const next = ((index % items.length) + items.length) % items.length;
      activeIndexRef.current = next;
      setActiveIndex(next);
      scrollCardIntoView(next);

      if (userInitiated) {
        interactingRef.current = true;
        if (interactionTimer.current) clearTimeout(interactionTimer.current);
        interactionTimer.current = setTimeout(() => {
          interactingRef.current = false;
        }, 30000);
      }
    },
    [items.length, scrollCardIntoView]
  );

  useEffect(() => {
    const id = setInterval(() => {
      if (interactingRef.current) return;
      activate(activeIndexRef.current + 1, false);
    }, 5000);
    return () => clearInterval(id);
  }, [activate]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let scrollTimer: ReturnType<typeof setTimeout> | null = null;
    const onScroll = () => {
      interactingRef.current = true;
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        interactingRef.current = false;
      }, 3000);
    };
    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      rail.removeEventListener("scroll", onScroll);
      if (scrollTimer) clearTimeout(scrollTimer);
    };
  }, []);

  return (
    <div
      className={`panel-rail ${railClassName}`.trim()}
      ref={railRef}
      aria-label={ariaLabel}
    >
      {items.map((item, index) => {
        const extra =
          typeof cardClassName === "function"
            ? cardClassName(item, index)
            : cardClassName;
        const active = index === activeIndex;
        return (
          <article
            key={index}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
            tabIndex={0}
            className={`panel-card ${extra} ${active ? "is-active" : ""}`.trim()}
            onClick={() => activate(index, true)}
            onFocus={() => activate(index, true)}
          >
            {renderCard(item, index, active)}
          </article>
        );
      })}
    </div>
  );
}

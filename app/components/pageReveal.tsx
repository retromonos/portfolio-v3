"use client";

import { useId, useLayoutEffect, useRef, type ReactNode } from "react";

const CELL_SIZE = 40;

/** Clip the content itself so the body's background shows through the gaps. */
export default function PageReveal({ children }: { children: ReactNode }) {
  const id = `page-reveal-${useId().replace(/:/g, "")}`;
  const contentRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    const content = contentRef.current;
    const path = pathRef.current;
    if (!content || !path) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let finished = false;
    const finish = () => {
      finished = true;
      cancelAnimationFrame(frame);
      content.style.removeProperty("clip-path");
      content.dataset.reveal = "complete";
      path.removeAttribute("d");
    };

    if (motion.matches || !CSS.supports("clip-path", `url(#${id})`)) {
      finish();
      return;
    }

    let width = 0;
    let height = 0;
    let cells: { delay: number; shape: string }[] = [];
    let next = 0;
    let revealed = "";
    let elapsed = 0;
    let started: number | undefined;

    const updatePath = () => {
      const previous = next;
      while (next < cells.length && cells[next].delay <= elapsed) {
        revealed += cells[next++].shape;
      }
      if (next !== previous) path.setAttribute("d", revealed);
    };

    const measure = () => {
      if (finished) return;
      const bounds = content.getBoundingClientRect();
      if (bounds.width === width && bounds.height === height) return;
      width = bounds.width;
      height = bounds.height;
      const columns = Math.ceil(width / CELL_SIZE);
      const rows = Math.ceil(height / CELL_SIZE);
      cells = [];
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          // A reproducible scattered wave, bounded even on long pages.
          const scatter = ((column * 73856093 ^ row * 19349663) >>> 0) % 421;
          cells.push({
            delay: 60 + scatter + (row / rows) * 250 + (column / columns) * 160,
            shape: `M${column * CELL_SIZE} ${row * CELL_SIZE}h40v40h-40z`,
          });
        }
      }
      cells.sort((a, b) => a.delay - b.delay);
      next = 0;
      revealed = "";
      path.setAttribute("d", "");
      // Fonts, images, and restored routes can resize immediately after mount.
      // Rebuild at the current progress instead of cancelling the animation.
      updatePath();
    };

    measure();
    content.style.clipPath = `url(#${id})`;
    content.dataset.reveal = "running";

    const tick = (time: number) => {
      if (finished) return;
      started ??= time;
      elapsed = time - started;
      updatePath();
      if (cells.length > 0 && next === cells.length) finish();
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    // Next.js restores scroll during navigation. Only user scroll gestures should
    // finish the reveal; a generic scroll listener cancels it on route entry.
    window.addEventListener("wheel", finish, { once: true, passive: true });
    window.addEventListener("touchmove", finish, { once: true, passive: true });
    content.addEventListener("focusin", finish, { once: true });
    motion.addEventListener("change", finish, { once: true });
    const observer = new ResizeObserver(measure);
    observer.observe(content);

    return () => {
      finish();
      observer.disconnect();
      window.removeEventListener("wheel", finish);
      window.removeEventListener("touchmove", finish);
      content.removeEventListener("focusin", finish);
      motion.removeEventListener("change", finish);
    };
  }, [id]);

  return (
    <>
      <svg width="0" height="0" aria-hidden="true" className="page-reveal-defs">
        <defs>
          <clipPath id={id} clipPathUnits="userSpaceOnUse">
            <path ref={pathRef} />
          </clipPath>
        </defs>
      </svg>
      <div ref={contentRef} className="page-reveal">{children}</div>
    </>
  );
}

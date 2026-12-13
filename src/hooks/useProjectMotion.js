import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import useReducedMotion from "./useReducedMotion";

const easing = "cubic-bezier(0.22, 1, 0.36, 1)";

export default function useProjectMotion(projects) {
  const galleryRef = useRef(null);
  const gridRef = useRef(null);
  const overlayRef = useRef(null);
  const pending = useRef(null);
  const animations = useRef(new Set());
  const generation = useRef(0);
  const reducedMotion = useReducedMotion();

  const stop = useCallback(() => {
    generation.current += 1;
    animations.current.forEach(animation => animation.cancel());
    animations.current.clear();
    overlayRef.current?.replaceChildren();
    if (galleryRef.current) {
      galleryRef.current.style.height = "";
      galleryRef.current.style.overflow = "";
      delete galleryRef.current.dataset.animating;
    }
  }, []);

  const animate = useCallback((element, frames, options, onFinish) => {
    const animation = element.animate(frames, options);
    animations.current.add(animation);
    const finish = () => {
      animations.current.delete(animation);
      onFinish?.();
    };
    animation.finished.then(finish, finish);
    return animation;
  }, []);

  const prepare = useCallback(nextProjects => {
    const gallery = galleryRef.current;
    const grid = gridRef.current;
    if (!gallery || !grid || reducedMotion || typeof grid.animate !== "function") {
      pending.current = null;
      stop();
      return;
    }

    // Measure the current visual positions before cancelling an earlier switch.
    // A new selection can then continue smoothly from an unfinished animation.
    const bounds = gallery.getBoundingClientRect();
    const nextIds = new Set(nextProjects.map(project => project.id));
    const positions = new Map();
    const leaving = [];
    Array.from(grid.children).forEach(card => {
      const rect = card.getBoundingClientRect();
      const opacity = getComputedStyle(card).opacity;
      positions.set(card.dataset.projectId, { rect, opacity: Number(opacity) });
      if (!nextIds.has(card.dataset.projectId)) {
        const clone = card.cloneNode(true);
        const content = card.querySelector(".project-card-content");
        const clonedContent = clone.querySelector(".project-card-content");
        if (content && clonedContent) {
          const visual = getComputedStyle(content);
          clonedContent.style.opacity = visual.opacity;
          clonedContent.style.transform = visual.transform;
          clonedContent.removeAttribute("data-reveal-state");
        }
        leaving.push({
          clone,
          rect,
          opacity,
        });
      }
    });

    stop();
    gallery.style.height = `${bounds.height}px`;
    pending.current = { positions, height: bounds.height, generation: generation.current };

    // Exiting previews are inert visual copies; only the new filtered list
    // remains available to links, keyboard navigation, and screen readers.
    leaving.forEach(({ clone, rect, opacity }) => {
      clone.setAttribute("inert", "");
      clone.setAttribute("tabindex", "-1");
      clone.setAttribute("aria-hidden", "true");
      Object.assign(clone.style, {
        position: "absolute",
        left: `${rect.left - bounds.left}px`,
        top: `${rect.top - bounds.top}px`,
        width: `${rect.width}px`,
        height: `${rect.height}px`,
        margin: "0",
        pointerEvents: "none",
      });
      overlayRef.current.appendChild(clone);
      animate(clone, [
        { opacity, transform: "translateY(0) scale(1)" },
        { opacity: 0, transform: "translateY(-10px) scale(0.985)" },
      ], { duration: 180, easing: "ease-out", fill: "forwards" }, () => clone.remove());
    });
  }, [animate, reducedMotion, stop]);

  useLayoutEffect(() => {
    if (reducedMotion) {
      pending.current = null;
      stop();
      return;
    }
    const previous = pending.current;
    pending.current = null;
    if (!previous) return;

    const gallery = galleryRef.current;
    const grid = gridRef.current;
    const nextHeight = grid.getBoundingClientRect().height;
    gallery.style.height = `${nextHeight}px`;
    gallery.style.overflow = "clip";
    gallery.dataset.animating = "true";

    Array.from(grid.children).forEach((card, index) => {
      const current = card.getBoundingClientRect();
      const before = previous.positions.get(card.dataset.projectId);
      if (before) {
        const x = before.rect.left - current.left;
        const y = before.rect.top - current.top;
        if (Math.abs(x) > 1 || Math.abs(y) > 1 || before.opacity < 1) {
          animate(card, [
            { opacity: before.opacity, transform: `translate(${x}px, ${y}px)` },
            { opacity: 1, transform: "translate(0, 0)" },
          ], { duration: 440, easing });
        }
      } else {
        animate(card, [
          { opacity: 0, transform: "translateY(22px)" },
          { opacity: 1, transform: "translateY(0)" },
        ], { duration: 360, delay: Math.min(index, 5) * 35, easing, fill: "backwards" });
      }
    });

    if (Math.abs(previous.height - nextHeight) > 1) {
      animate(gallery, [
        { height: `${previous.height}px` },
        { height: `${nextHeight}px` },
      ], { duration: 440, easing });
    }

    Promise.allSettled(Array.from(animations.current, animation => animation.finished)).then(() => {
      if (generation.current !== previous.generation) return;
      gallery.style.height = "";
      gallery.style.overflow = "";
      delete gallery.dataset.animating;
    });
  }, [projects, reducedMotion, animate, stop]);

  useEffect(() => {
    const onResize = () => {
      pending.current = null;
      stop();
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      stop();
    };
  }, [stop]);

  return { galleryRef, gridRef, overlayRef, prepare };
}

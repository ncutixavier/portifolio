import { useEffect } from "react";
import useReducedMotion from "./useReducedMotion";

const targets = "[data-scroll-reveal], .companies, .section-heading, .work-toolbar, .experience-intro, .experience-item, .appointment-card, .contact-copy, .contact-form";
const groups = ".project-grid, .experience-list, .contact-grid";

export default function useScrollReveal() {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || typeof IntersectionObserver !== "function" || typeof Element.prototype.animate !== "function") return;

    const registered = new Set();
    const animations = new Map();
    const inViewport = element => {
      const rect = element.getBoundingClientRect();
      return rect.top < window.innerHeight && rect.bottom > 0;
    };
    const isFiltering = element => Boolean(element.closest(".project-gallery[data-animating]"));

    const reveal = (element, delay = 0, immediate = false) => {
      observer.unobserve(element);
      animations.get(element)?.cancel();
      animations.delete(element);
      element.dataset.revealState = immediate ? "visible" : "revealing";
      if (immediate) return;

      const animation = element.animate([
        { opacity: 0, transform: "translateY(32px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], {
        duration: 680,
        delay,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "backwards",
      });
      animations.set(element, animation);
      const finish = () => {
        if (animations.get(element) !== animation) return;
        animations.delete(element);
        element.dataset.revealState = "visible";
      };
      animation.finished.then(finish, finish);
    };

    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting && entry.target.dataset.revealState === "pending");
      visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
      const stagger = new Map();
      visible.forEach(({ target }) => {
        if (isFiltering(target)) {
          reveal(target, 0, true);
          return;
        }
        const group = target.closest(groups) || target.parentElement;
        const index = stagger.get(group) || 0;
        stagger.set(group, index + 1);
        reveal(target, Math.min(index, 2) * 90);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });

    const register = element => {
      if (registered.has(element) || element.closest(".project-exits, [aria-hidden='true']")) return;
      registered.add(element);
      // Keep content already on screen readable on load, deep links, and
      // preference changes. Off-screen content reveals when it comes into view.
      if (element.getBoundingClientRect().bottom <= 0 || inViewport(element)) {
        reveal(element, 0, true);
      } else {
        element.dataset.revealState = "pending";
        observer.observe(element);
      }
    };

    const visit = (node, action) => {
      if (!(node instanceof Element)) return;
      if (node.matches(targets)) action(node);
      node.querySelectorAll(targets).forEach(action);
    };
    const unregister = element => {
      observer.unobserve(element);
      animations.get(element)?.cancel();
      animations.delete(element);
      registered.delete(element);
      delete element.dataset.revealState;
    };

    document.querySelectorAll(targets).forEach(register);
    const mutations = new MutationObserver(records => {
      records.forEach(record => {
        record.removedNodes.forEach(node => { if (!node.isConnected) visit(node, unregister); });
        record.addedNodes.forEach(node => { if (node.isConnected) visit(node, register); });
      });
    });
    const main = document.querySelector("main");
    if (main) mutations.observe(main, { childList: true, subtree: true });

    // Keyboard users should never have to wait for a hidden or delayed card.
    const onFocus = event => {
      const element = event.target.closest("[data-reveal-state]") || event.target.querySelector("[data-reveal-state]");
      if (element) reveal(element, 0, true);
    };
    document.addEventListener("focusin", onFocus);

    return () => {
      observer.disconnect();
      mutations.disconnect();
      document.removeEventListener("focusin", onFocus);
      animations.forEach(animation => animation.cancel());
      animations.clear();
      registered.forEach(element => delete element.dataset.revealState);
    };
  }, [reducedMotion]);
}

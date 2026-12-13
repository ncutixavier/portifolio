import "@testing-library/jest-dom";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import Projects from "./Projects";

const originalAnimate = Element.prototype.animate;
const originalMatchMedia = window.matchMedia;
let media;
let listeners;
let animations;

beforeEach(() => {
  listeners = new Set();
  media = {
    matches: false,
    addEventListener: (name, listener) => listeners.add(listener),
    removeEventListener: (name, listener) => listeners.delete(listener),
  };
  window.matchMedia = jest.fn(() => media);
  animations = [];
  Element.prototype.animate = jest.fn(() => {
    let resolve;
    let reject;
    const animation = {
      finished: new Promise((done, fail) => { resolve = done; reject = fail; }),
      cancel: jest.fn(() => reject(new DOMException("Cancelled", "AbortError"))),
      finish: () => resolve(),
    };
    animations.push(animation);
    return animation;
  });
});

afterEach(() => {
  Element.prototype.animate = originalAnimate;
  window.matchMedia = originalMatchMedia;
});

const choose = name => fireEvent.click(screen.getByRole("button", { name, exact: true }));
const projectLinks = () => within(document.getElementById("project-grid")).getAllByRole("link");
const finishAnimations = async () => {
  await act(async () => { animations.forEach(animation => animation.finish()); });
};

test("switches the accessible results immediately while outgoing cards fade away", async () => {
  render(<Projects />);
  choose("Web");
  expect(projectLinks()).toHaveLength(4);
  expect(screen.queryByRole("link", { name: /Explore Donzela/ })).not.toBeInTheDocument();
  expect(document.querySelector(".project-exits")).not.toBeEmptyDOMElement();
  expect(document.querySelector(".project-exits > a")).toHaveAttribute("inert");
  expect(screen.getByRole("status")).toHaveTextContent("04 PROJECTS");
  await finishAnimations();
  expect(document.querySelector(".project-exits")).toBeEmptyDOMElement();
  expect(document.querySelector(".project-gallery").style.height).toBe("");
});

test("keeps the latest selection after rapid switches and stale animation completions", async () => {
  render(<Projects />);
  choose("Mobile");
  choose("Backend");
  choose("All work 8");
  await finishAnimations();
  expect(projectLinks()).toHaveLength(8);
  expect(screen.getByRole("button", { name: "All work 8" })).toHaveAttribute("aria-pressed", "true");
  expect(document.querySelector(".project-exits")).toBeEmptyDOMElement();
  expect(document.querySelector(".project-gallery")).not.toHaveAttribute("data-animating");
});

test("switches without animation when reduced motion is requested", () => {
  media.matches = true;
  render(<Projects />);
  choose("Mobile");
  expect(projectLinks()).toHaveLength(3);
  expect(screen.getByRole("link", { name: /Explore Donzela/ })).toBeInTheDocument();
  expect(Element.prototype.animate).not.toHaveBeenCalled();
  expect(document.querySelector(".project-exits")).toBeEmptyDOMElement();
});

test("stops an active transition when the reduced-motion preference changes", async () => {
  render(<Projects />);
  choose("Web");
  const activeAnimations = [...animations];
  await act(async () => {
    media.matches = true;
    listeners.forEach(listener => listener());
  });
  expect(activeAnimations.every(animation => animation.cancel.mock.calls.length)).toBe(true);
  expect(document.querySelector(".project-exits")).toBeEmptyDOMElement();
  const count = animations.length;
  choose("Backend");
  expect(projectLinks()).toHaveLength(1);
  expect(animations).toHaveLength(count);
});

test("keeps filtering functional when the animation API is unavailable", () => {
  Element.prototype.animate = undefined;
  render(<Projects />);
  choose("Backend");
  expect(projectLinks()).toHaveLength(1);
  expect(screen.getByRole("link", { name: /Explore Expresso API/ })).toBeInTheDocument();
  expect(document.querySelector(".project-gallery").style.height).toBe("");
});

test("cancels unfinished animations when the gallery unmounts", async () => {
  const { unmount } = render(<Projects />);
  choose("Mobile");
  const activeAnimations = [...animations];
  await act(async () => unmount());
  expect(activeAnimations.length).toBeGreaterThan(0);
  expect(activeAnimations.every(animation => animation.cancel.mock.calls.length)).toBe(true);
});

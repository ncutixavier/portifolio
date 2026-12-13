import "@testing-library/jest-dom";
import { act, render, screen } from "@testing-library/react";
import useScrollReveal from "./useScrollReveal";

const originalAnimate = Element.prototype.animate;
const originalMatchMedia = window.matchMedia;
const originalObserver = window.IntersectionObserver;
let media;
let listeners;
let observers;
let animations;
let bounds;

function Harness({ second = true, filtering = false, first = true }) {
  useScrollReveal();
  return (
    <main>
      <div className="project-gallery" data-animating={filtering ? "true" : undefined}>
        <div className="project-grid">
          {first && <a href="#first"><div data-scroll-reveal="">First project</div></a>}
          {second && <a href="#second"><div data-scroll-reveal="">Second project</div></a>}
        </div>
      </div>
    </main>
  );
}

beforeEach(() => {
  listeners = new Set();
  media = {
    matches: false,
    addEventListener: (name, callback) => listeners.add(callback),
    removeEventListener: (name, callback) => listeners.delete(callback),
  };
  window.matchMedia = jest.fn(() => media);
  observers = [];
  window.IntersectionObserver = class {
    constructor(callback) {
      this.callback = callback;
      this.observe = jest.fn();
      this.unobserve = jest.fn();
      this.disconnect = jest.fn();
      observers.push(this);
    }
  };
  bounds = jest.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue({
    top: 1200, bottom: 1500, left: 0, right: 300, width: 300, height: 300,
  });
  animations = [];
  Element.prototype.animate = jest.fn((frames, options) => {
    let resolve;
    let reject;
    const animation = {
      options,
      finished: new Promise((done, fail) => { resolve = done; reject = fail; }),
      cancel: jest.fn(() => reject(new DOMException("Cancelled", "AbortError"))),
      finish: () => resolve(),
    };
    animations.push(animation);
    return animation;
  });
});

afterEach(() => {
  bounds.mockRestore();
  Element.prototype.animate = originalAnimate;
  window.matchMedia = originalMatchMedia;
  window.IntersectionObserver = originalObserver;
});

const enter = (...elements) => act(() => {
  observers[0].callback(elements.map((target, index) => ({
    target, isIntersecting: true, boundingClientRect: { top: 400, left: index * 320 },
  })));
});

test("reveals individual off-screen projects with a stagger, once per appearance", async () => {
  render(<Harness />);
  const first = screen.getByText("First project");
  const second = screen.getByText("Second project");
  expect(first).toHaveAttribute("data-reveal-state", "pending");
  enter(first, second);
  expect(first).toHaveAttribute("data-reveal-state", "revealing");
  expect(animations[1].options.delay).toBeGreaterThan(animations[0].options.delay);
  await act(async () => animations.forEach(animation => animation.finish()));
  expect(first).toHaveAttribute("data-reveal-state", "visible");
  enter(first, second);
  expect(animations).toHaveLength(2);
});

test("shows a pending project immediately when its link receives keyboard focus", () => {
  render(<Harness />);
  const first = screen.getByText("First project");
  act(() => first.closest("a").focus());
  expect(first).toHaveAttribute("data-reveal-state", "visible");
  expect(Element.prototype.animate).not.toHaveBeenCalled();
});

test("registers newly mounted cards and cancels the reveal of a removed card", async () => {
  const { rerender } = render(<Harness second={false} />);
  const first = screen.getByText("First project");
  enter(first);
  const active = animations[0];
  await act(async () => rerender(<Harness first={false} second />));
  const second = screen.getByText("Second project");
  expect(active.cancel).toHaveBeenCalled();
  expect(second).toHaveAttribute("data-reveal-state", "pending");
  expect(observers[0].observe).toHaveBeenCalledWith(second);
});

test("does not add a second entrance animation during a project filter transition", () => {
  render(<Harness filtering />);
  const first = screen.getByText("First project");
  enter(first);
  expect(first).toHaveAttribute("data-reveal-state", "visible");
  expect(Element.prototype.animate).not.toHaveBeenCalled();
});

test("reveals all pending content and cancels movement when reduced motion is enabled", async () => {
  render(<Harness />);
  enter(screen.getByText("First project"));
  await act(async () => {
    media.matches = true;
    listeners.forEach(callback => callback());
  });
  expect(animations[0].cancel).toHaveBeenCalled();
  expect(screen.getByText("First project")).not.toHaveAttribute("data-reveal-state");
  expect(screen.getByText("Second project")).not.toHaveAttribute("data-reveal-state");
});

test.each(["reduced motion", "missing animation API", "missing observer API"])("keeps content visible with %s", condition => {
  if (condition === "reduced motion") media.matches = true;
  if (condition === "missing animation API") Element.prototype.animate = undefined;
  if (condition === "missing observer API") window.IntersectionObserver = undefined;
  render(<Harness />);
  expect(screen.getByText("First project")).not.toHaveAttribute("data-reveal-state");
  expect(screen.getByText("Second project")).not.toHaveAttribute("data-reveal-state");
  expect(animations).toHaveLength(0);
});

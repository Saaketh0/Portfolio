import { act, render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("./CanyonBackground", () => () => <div data-testid="canyon-background" />);

test("renders the portfolio sections", () => {
  const originalObserver = window.IntersectionObserver;
  const observers = [];
  window.IntersectionObserver = class {
    constructor(callback) { this.callback = callback; }
    observe(target) { this.target = target; observers.push(this); }
    disconnect() {}
  };
  try {
    render(<App />);
    expect(screen.getByRole("heading", { name: /about me/i })).toBeInTheDocument();
    const projects = screen.getByRole("heading", { name: /projects/i });
    const projectObserver = observers.find((observer) => observer.target === projects);
    expect(projectObserver).toBeDefined();
    act(() => projectObserver.callback([{ isIntersecting: true }]));
    expect(projects).toHaveClass("is-visible");
  } finally {
    window.IntersectionObserver = originalObserver;
  }
});

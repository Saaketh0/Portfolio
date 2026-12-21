import { act, fireEvent, render, screen } from "@testing-library/react";
import { IntroductionText } from "./IntroductionSection";

test("exposes only the active introduction paragraph", () => {
  const { rerender } = render(<IntroductionText activeIndex={0} />);
  expect(screen.getByText(/I'm Saaketh/).parentElement).not.toHaveAttribute("aria-hidden", "true");
  expect(screen.getByText(/I currently specialize/).parentElement).toHaveAttribute("aria-hidden", "true");
  rerender(<IntroductionText activeIndex={1} />);
  expect(screen.getByText(/I'm Saaketh/).parentElement).toHaveAttribute("aria-hidden", "true");
  expect(screen.getByText(/I currently specialize/).parentElement).not.toHaveAttribute("aria-hidden", "true");
});

test("hovering over Whimsy starts a confetti burst", () => {
  jest.useFakeTimers();
  render(<IntroductionText activeIndex={2} />);
  expect(document.querySelector(".confetti")).toBeNull();
  fireEvent.mouseEnter(screen.getByRole("button", { name: "Having Fun" }));
  expect(document.querySelector(".confetti")).toBeInTheDocument();
  act(() => jest.advanceTimersByTime(3300));
  fireEvent.mouseLeave(screen.getByRole("button", { name: "Having Fun" }));
  fireEvent.mouseEnter(screen.getByRole("button", { name: "Having Fun" }));
  expect(document.querySelector(".confetti")).toBeNull();
  jest.useRealTimers();
});

test("interest buttons replace and restore the second paragraph", () => {
  render(<IntroductionText activeIndex={1} />);
  const button = screen.getByRole("button", { name: "Robotics" });
  fireEvent.click(button);
  expect(screen.getByText("I'm more experienced in the software side of robotics, having worked with sensor fusion, reinforcement learning, and CV mainly.")).toBeInTheDocument();
  fireEvent.click(button);
  expect(screen.getByText(/I currently specialize/)).toBeInTheDocument();
});

test("the chess knight links to the chess profile", () => {
  render(<IntroductionText activeIndex={2} />);
  expect(screen.getByRole("link", { name: "Chess.com profile" })).toHaveAttribute("href", "https://www.chess.com/member/saak_bb");
});

test("defers About Me images until the section begins", () => {
  const { rerender } = render(<IntroductionText activeIndex={-1} />);
  expect(screen.queryByAltText("UMass Amherst")).not.toBeInTheDocument();
  rerender(<IntroductionText activeIndex={0} />);
  expect(screen.getByAltText("UMass Amherst")).toBeInTheDocument();
  expect(screen.getByAltText("Canyon Code")).toBeInTheDocument();
});

import { render, screen } from "@testing-library/react";
import { ProjectsList } from "./ProjectsSection";

test("filters projects by topic and shows all by default", () => {
  const { rerender } = render(<ProjectsList selectedTopic="AI" />);
  expect(screen.getByText("Cobalt")).toBeInTheDocument();
  expect(screen.queryByText("RL Studies")).not.toBeInTheDocument();
  rerender(<ProjectsList selectedTopic="ML" />);
  expect(screen.getByText("RL Studies")).toBeInTheDocument();
  expect(screen.getByText("SongGraph")).toBeInTheDocument();
  rerender(<ProjectsList />);
  expect(screen.getByText("Cobalt")).toBeInTheDocument();
  expect(screen.getByText("RL Studies")).toBeInTheDocument();
});

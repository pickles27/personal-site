import { render, screen } from "@testing-library/react";
import Home from "./page";

test("Displays name", () => {
  render(<Home />);

  expect(screen.getByRole("heading", { name: "Sarah Pickrahn" }));
});

test("Displays blurb", () => {
  render(<Home />);

  expect(
    screen.getByText(
      "Hi, I'm Sarah. I'm a software engineer living in the San Francisco Bay Area. When I'm not working, I'm playing chess, thinking about chess, or powerlifting."
    )
  );
});

test("Displays headshot", () => {
  render(<Home />);

  expect(screen.getByRole("img", { name: "Sarah headshot" }));
});

test("Displays social links", () => {
  render(<Home />);

  expect(screen.getByRole("link", { name: "Github" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "LinkedIn" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Email" })).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: "Chess.com Profile" })
  ).toHaveAttribute("href", "https://www.chess.com/member/powerpicklzzzzz");
  expect(
    screen.getByRole("link", { name: "OpenPowerlifting Profile" })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: "Show me your cat!" })
  ).toBeInTheDocument();
});

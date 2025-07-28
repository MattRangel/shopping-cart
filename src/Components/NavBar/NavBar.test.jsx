import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import NavBar from "./NavBar.jsx";

describe("Navigation links", () => {
  const renderNavBar = () => {
    render(
      <MemoryRouter>
        <NavBar />
      </MemoryRouter>,
    );
  };

  it("has home link", () => {
    renderNavBar();

    expect(screen.getByText(/Home/i)).toHaveAttribute("href", "/");
  });

  it("has cart link", () => {
    renderNavBar();

    expect(screen.getByText(/Cart/i)).toHaveAttribute("href", "/cart");
  });
});

describe("Cart size", () => {
  it("displays given cart size on cart tab", () => {
    render(
      <MemoryRouter>
        <NavBar cartSize={4} />
      </MemoryRouter>,
    );

    expect(screen.getByText(/Cart/i)).toHaveTextContent(4);
  });
});

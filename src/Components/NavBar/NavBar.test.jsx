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

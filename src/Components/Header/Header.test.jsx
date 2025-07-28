import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Header from "./Header.jsx";

describe("Navigation links", () => {
  const renderHeader = () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );
  };

  it("has home link", () => {
    renderHeader();

    expect(screen.getByText(/Home/i)).toHaveAttribute("href", "/");
  });

  it("has cart link", () => {
    renderHeader();

    expect(screen.getByText(/Cart/i)).toHaveAttribute("href", "/cart");
  });
});

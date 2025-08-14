import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Home from "./Home.jsx";

describe("category selector", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  const shopMock = vi.hoisted(() => ({
    getCategories: vi.fn(),
    getProductsOf: vi.fn(),
  }));

  vi.mock("./Components/APIs/shop.jsx", () => ({
    getCategories: shopMock.getCategories,
    getProductsOf: shopMock.getProductsOf,
  }));

  it("sets select options from shop API", async () => {
    const mockCategories = ["Category 1", "Category 2"];
    shopMock.getCategories.mockReturnValue(Promise.resolve(mockCategories));
    render(<Home />);

    const select = await screen.findByLabelText(/category/i);
    const options = await within(select).findAllByRole("option");

    expect(options.map((obj) => obj.value)).toEqual(["", ...mockCategories]);
  });

  it("calls shop API function getProductsOf with category name on change", async () => {
    const mockCategories = ["Category 1", "Category 2"];
    shopMock.getCategories.mockReturnValue(Promise.resolve(mockCategories));
    shopMock.getProductsOf.mockReturnValue(Promise.resolve([]));
    const user = userEvent.setup();
    render(<Home />);

    const select = await screen.findByLabelText(/category/i);

    await user.selectOptions(select, mockCategories[1]);

    expect(shopMock.getProductsOf).toHaveBeenCalledExactlyOnceWith(
      mockCategories[1],
    );
  });
});

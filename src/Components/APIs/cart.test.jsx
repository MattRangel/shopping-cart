import { describe, it, expect, vi, beforeEach } from "vitest";
import createCartAPI from "./cart.jsx";

let cartAPI;
let initialCart;
let setCart;

beforeEach(() => {
  setCart = vi.fn();
  initialCart = [
    { id: 3, quantity: 5 },
    { id: 2, quantity: 1 },
    { id: 10, quantity: 7 },
  ];

  cartAPI = createCartAPI(initialCart, setCart);
});

describe("update functions", () => {
  describe("add()", () => {
    it("adds a new entry when one doesn't exist", () => {
      cartAPI.add(4);
      expect(setCart).toHaveBeenCalledExactlyOnceWith([
        ...initialCart,
        { id: 4, quantity: 1 },
      ]);
    });

    it("increases quantity of existing entry in place", () => {
      cartAPI.add(2);
      expect(setCart).toHaveBeenCalledExactlyOnceWith([
        initialCart[0],
        { id: 2, quantity: 2 },
        initialCart[2],
      ]);
    });

    it("can increase quantity by more than one", () => {
      cartAPI.add(2, 4);
      expect(setCart).toHaveBeenCalledExactlyOnceWith([
        initialCart[0],
        { id: 2, quantity: 5 },
        initialCart[2],
      ]);
    });
  });

  describe("remove()", () => {
    it("removes specified entry and nothing else", () => {
      cartAPI.remove(3);
      expect(setCart).toHaveBeenCalledExactlyOnceWith([
        initialCart[1],
        initialCart[2],
      ]);
    });
  });

  describe("setQuantity()", () => {
    it("sets quantity of existing entry to given value", () => {
      cartAPI.setQuantity(3, 15);
      expect(setCart).toHaveBeenCalledExactlyOnceWith([
        { id: 3, quantity: 15 },
        initialCart[1],
        initialCart[2],
      ]);
    });

    it("adds new entry with given quantity when one doesn't exist", () => {
      cartAPI.setQuantity(11, 10);
      expect(setCart).toHaveBeenCalledExactlyOnceWith([
        ...initialCart,
        { id: 11, quantity: 10 },
      ]);
    });
  });
});

describe("attribute functions", () => {
  describe("size()", () => {
    it("returns sum of quantities", () => {
      expect(cartAPI.size).toEqual(13);
    });
  });

  describe("quantityOf()", () => {
    it("returns quantity of item in cart", () => {
      expect(cartAPI.quantityOf(3)).toEqual(5);
    });

    it("returns 0 when item ID is not in cart", () => {
      expect(cartAPI.quantityOf(100)).toEqual(0);
    });
  });
});

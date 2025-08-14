export default function createCartActions(cartAPI) {
  return {
    Add: ({ productID }) => (
      <button onClick={() => cartAPI.add(productID)}>Add to Cart</button>
    ),

    QuantityAdjust: ({ productID }) => (
      <label>
        Quantity:{" "}
        <input
          type="number"
          value={cartAPI.quantityOf(productID)}
          min="1"
          onChange={(e) => cartAPI.setQuantity(productID, +e.target.value)}
        />
      </label>
    ),

    Remove: ({ productID }) => (
      <button onClick={() => cartAPI.remove(productID)}>Remove</button>
    ),
  };
}

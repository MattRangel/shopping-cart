export default function createCartActions(cartAPI) {
  return {
    Add: ({ productID }) => (
      <button onClick={() => cartAPI.add(productID)}>Add to Cart</button>
    ),
  };
}

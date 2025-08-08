export default function createCartAPI(cart, setCart) {
  return {
    add: (id, quantity = 1) => {
      setCart((cart) => {
        const index = cart.findIndex((item) => item.id === id);
        return index >= 0
          ? cart.splice(index, 1, { id, quantity: quantity + cart.quantity })
          : [...cart, { id, quantity }];
      });
    },
  };
}

export default function createCartAPI(cart, setCart) {
  return {
    add: (id, quantity = 1) => {
      setCart((cart) => {
        const index = cart.findIndex((item) => item.id === id);
        return index >= 0
          ? cart.toSpliced(index, 1, {
              id,
              quantity: quantity + cart[index].quantity,
            })
          : [...cart, { id, quantity }];
      });
    },
    size: cart.reduce((acc, item) => acc + item.quantity, 0),
    cart: cart,
  };
}

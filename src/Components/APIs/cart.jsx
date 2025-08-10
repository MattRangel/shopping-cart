export default function createCartAPI(cart, setCart) {
  return {
    add: (id, quantity = 1) => {
      setCart((cart) => {
        const index = cart.findIndex((item) => item.id === id);
        return cart.toSpliced(index < 0 ? cart.length : index, 1, {
          id,
          quantity: (cart[index]?.quantity || 0) + quantity,
        });
      });
    },

    remove: (id) => {
      setCart((cart) => {
        const index = cart.findIndex((item) => item.id === id);
        return cart.toSpliced(index < 0 ? cart.length : index, 1);
      });
    },

    setQuantity: (id, quantity) => {
      setCart((cart) => {
        const index = cart.findIndex((item) => item.id === id);
        return cart.toSpliced(index, 1, { id, quantity });
      });
    },

    size: cart.reduce((acc, item) => acc + item.quantity, 0),

    cart: cart,

    quantityOf: (id) => cart.find((item) => item.id === id)?.quantity || 0,
  };
}

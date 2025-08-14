export default function createCartAPI(cart, setCart) {
  return {
    add: (id, quantity = 1) => {
      const index = cart.findIndex((item) => item.id === id);
      const newCart = cart.toSpliced(index < 0 ? cart.length : index, 1, {
        id,
        quantity: (cart[index]?.quantity || 0) + quantity,
      });
      setCart(newCart);
    },

    remove: (id) => {
      const index = cart.findIndex((item) => item.id === id);
      const newCart = cart.toSpliced(index < 0 ? cart.length : index, 1);
      setCart(newCart);
    },

    setQuantity: (id, quantity) => {
      const index = cart.findIndex((item) => item.id === id);
      const newCart = cart.toSpliced(index < 0 ? cart.length : index, 1, {
        id,
        quantity,
      });
      setCart(newCart);
    },

    size: cart.reduce((acc, item) => acc + item.quantity, 0),

    cart: cart,

    quantityOf: (id) => cart.find((item) => item.id === id)?.quantity || 0,
  };
}

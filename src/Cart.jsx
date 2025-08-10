import { useOutletContext } from "react-router-dom";
import { useEffect, useState } from "react";
import * as shop from "./Components/APIs/shop.jsx";
import ProductDisplay from "./Components/ProductDisplay/ProductDisplay.jsx";
import createCartButtons from "./Components/cartButtons/cartButtons.jsx";

function Cart() {
  const [products, setProducts] = useState([]);

  const cartAPI = useOutletContext();
  const cartButtons = createCartButtons(cartAPI);

  useEffect(() => {
    const productIDs = cartAPI.cart.map((item) => item.id);
    shop.getProducts(productIDs).then(setProducts);
  }, [cartAPI.cart]);

  return (
    <>
      <h1>Your Cart:</h1>
      <ProductDisplay
        products={products}
        buttons={[cartButtons.QuantityAdjust, cartButtons.Remove]}
      />
    </>
  );
}

export default Cart;

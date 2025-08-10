import { useOutletContext } from "react-router-dom";
import { useEffect, useState } from "react";
import * as shop from "./Components/APIs/shop.jsx";
import ProductDisplay from "./Components/ProductDisplay/ProductDisplay.jsx";

function Cart() {
  const cartAPI = useOutletContext();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const productIDs = cartAPI.cart.map((item) => item.id);
    shop.getProducts(productIDs).then(setProducts);
  }, [cartAPI.cart]);

  return (
    <>
      <h1>Your Cart:</h1>
      <ProductDisplay products={products} />
    </>
  );
}

export default Cart;

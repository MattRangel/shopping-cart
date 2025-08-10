import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import * as shop from "./Components/APIs/shop.jsx";
import ProductDisplay from "./Components/ProductDisplay/ProductDisplay.jsx";
import createCartButtons from "./Components/cartButtons/cartButtons.jsx";

function Home() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(undefined);
  const [displayedProducts, setDisplayedProducts] = useState([]);

  const cartAPI = useOutletContext();
  const cartButtons = createCartButtons(cartAPI);

  useEffect(() => {
    shop.getCategories().then(setCategories);
  }, []);

  useEffect(() => {
    selectedCategory &&
      shop.getProductsOf(selectedCategory).then(setDisplayedProducts);
  }, [selectedCategory]);

  return (
    <>
      <h1>Welcome to the store!</h1>
      <label>
        Category:{" "}
        <select
          onChange={(e) => setSelectedCategory(e.target.value)}
          defaultValue=""
        >
          <option value="">--Choose a Category!--</option>
          {categories.map((name) => (
            <option value={name} key={name}>
              {name}
            </option>
          ))}
        </select>
      </label>
      {selectedCategory && (
        <ProductDisplay
          grid
          products={displayedProducts}
          buttons={[cartButtons.Add]}
        />
      )}
    </>
  );
}

export default Home;

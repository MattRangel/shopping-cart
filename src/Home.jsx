import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import * as shop from "./Components/APIs/shop.jsx";
import ProductDisplay from "./Components/ProductDisplay/ProductDisplay.jsx";
import ListItemSelector from "./Components/ListItemSelector/ListItemSelector.jsx";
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
      <h1>Welcome to Super Store!</h1>
      <ListItemSelector
        label="Category: "
        placeholderOption="--Chooose a Category!--"
        options={categories}
        onChange={setSelectedCategory}
      />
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

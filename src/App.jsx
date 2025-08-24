import styles from "./App.module.css";
import { useState } from "react";
import { Outlet } from "react-router-dom";
import NavBar from "./Components/NavBar/NavBar.jsx";
import createCartAPI from "./Components/APIs/cart.jsx";

function AppLayout() {
  const [cart, setCart] = useState([]);
  const cartAPI = createCartAPI(cart, setCart);

  return (
    <>
      <NavBar cartSize={cartAPI.size} />
      <div className={styles.content}>
        <Outlet context={cartAPI} />
      </div>
    </>
  );
}

export default AppLayout;

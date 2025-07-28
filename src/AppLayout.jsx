import { useState } from "react";
import { Outlet } from "react-router-dom";
import NavBar from "./Components/NavBar/NavBar.jsx";

function AppLayout() {
  const [cart, setCart] = useState([]);

  return (
    <>
      <NavBar cartSize={cart.length} />
      <Outlet />
    </>
  );
}

export default AppLayout;

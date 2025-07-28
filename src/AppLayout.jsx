import { Outlet } from "react-router-dom";
import Header from "./Components/Header/Header.jsx";

function AppLayout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}

export default AppLayout;

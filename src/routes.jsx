import AppLayout from "./AppLayout.jsx";
import Home from "./Home.jsx";
import Cart from "./Cart.jsx";

const routes = [
  {
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
    ],
  },
];

export default routes;

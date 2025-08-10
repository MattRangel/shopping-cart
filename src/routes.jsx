import App from "./App.jsx";
import Home from "./Home.jsx";
import Cart from "./Cart.jsx";

const routes = [
  {
    element: <App />,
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

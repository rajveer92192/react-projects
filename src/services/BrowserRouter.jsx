import { createBrowserRouter } from "react-router";
import AppLayout from "../App.jsx";
import ProtectedRoute from "../components/protectedRoute/ProtectedRoutes.jsx";
import MenuLoader from "../components/menu/MenuLoader.js";
import Error from "../ui/Error.jsx";

import { lazy } from "react";

const Menu = lazy(() => import("../components/menu/Menu.jsx"));
const ListOrder = lazy(() => import("../components/order/ListOrder.jsx"));
const UserRegister = lazy(() => import("../components/user/UserRegister.jsx"));
const ListCart = lazy(() => import("../components/cart/ListCart.jsx"));
const Checkout = lazy(() => import("../components/order/Checkout.jsx"));
const WishList = lazy(() => import("../components/wishList/Wishlist.jsx"));
const OrderDetail = lazy(() => import("../components/order/OrderDetail.jsx"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <Error />,
    children: [{ index: true, element: <UserRegister /> }],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: "/products", element: <Menu />, loader: MenuLoader },
          { path: "/cart", element: <ListCart /> },
          { path: "/wishlist", element: <WishList /> },
          { path: "/checkout", element: <Checkout /> },
          { path: "/orders", element: <ListOrder /> },
          { path: "/order/:id", element: <OrderDetail /> },
        ],
      },
    ],
  },
]);

export default router;

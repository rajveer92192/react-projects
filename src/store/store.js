import userReducer from "./slices/user";
import cartReducer from "./slices/cart";
import orderReducer from "./slices/order";
import orderHistoryReducer from "./slices/orderHistory";
import wishListReducer from "./slices/wishList";
import { configureStore } from "@reduxjs/toolkit";
import { loadFromSession, saveToSession } from "../utilis/helper";

const preloadedState = {
  user: loadFromSession("user_details"),
  order: loadFromSession("user_order"),
  cart: loadFromSession("user_cart"),
  orderHistory: loadFromSession("user_orderHistory"),
  wishList: loadFromSession("user_wishList")
};

export const store = configureStore({
  reducer: {
    user: userReducer,
    cart: cartReducer,
    order: orderReducer,
    orderHistory: orderHistoryReducer,
    wishList: wishListReducer
  },
  preloadedState
});

store.subscribe(() => {
  const { user, cart, order, orderHistory, wishList } = store.getState();
  saveToSession("user_details", user);
  saveToSession("user_order", order);
  saveToSession("user_cart", cart);
  saveToSession("user_orderHistory", orderHistory);
  saveToSession("user_wishList", wishList);
});

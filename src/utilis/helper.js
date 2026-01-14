import { initialCartState } from "../store/slices/cart";
import { initialOrderHistoryState } from "../store/slices/orderHistory";
import { initialWishListState } from "../store/slices/wishList";

// storage.js
export const loadFromSession = (key) => {
  try {
    const data = sessionStorage.getItem(key);
    if (key == "user_cart") {
      return data ? JSON.parse(data) : initialCartState;
    } else if (key == "user_orderHistory") {
      return data ? JSON.parse(data) : initialOrderHistoryState;
    } else if (key == "user_wishList") {
      return data ? JSON.parse(data) : initialWishListState;
    }
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
};

export const saveToSession = (key, value) => {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    console.log("");
  }
};

export const removeSession = (key) => {
  sessionStorage.removeItem(key);
};

export const loadFromLocal = (key) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : undefined;
  } catch {
    return undefined;
  }
};

export const saveToLocal = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    console.log("");
  }
};


export const formatPriceWithCurrency = (price) => {
   return `Rs. ${price?.toFixed(2)}`;
}
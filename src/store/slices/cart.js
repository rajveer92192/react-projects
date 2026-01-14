import { createSlice } from "@reduxjs/toolkit";

export const initialCartState = {
  products: [],
  subTotalCost: 0,
  totalCost: 0,
  totalTax: 0,
  totalProducts: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState : initialCartState,
  reducers: {
    addProductToCart: (state, action) => {
      const existingProduct = state.products.find(
        (p) => p.id === action.payload.id
      );

      if (existingProduct) {
        existingProduct.quantity += 1;
      } else {
        state.products.push({
          ...action.payload,
          quantity: 1,
        });
      }

      updateTotals(state);
    },
    increaseQty: (state, action) => {
      const product = state.products.find((p) => p.id === action.payload);

      if (product) {
        product.quantity += 1;
        updateTotals(state);
      }
    },
    decreaseQty: (state, action) => {
      const product = state.products.find((p) => p.id === action.payload);

      if (!product) return;

      if (product.quantity > 1) {
        product.quantity -= 1;
      } else {
        state.products = state.products.filter((p) => p.id !== action.payload);
      }

      updateTotals(state);
    },
    removeProductFromCart: (state, action) => {
      state.products = state.products.filter((p) => p.id !== action.payload);
      updateTotals(state);
    },
    clearCart: () => {
      return initialCartState;
    }
  },
});

export const cartActions = cartSlice.actions;
export default cartSlice.reducer;

const updateTotals = (state) => {
  state.subTotalCost = state.products.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  state.totalTax = 0.07 * state.subTotalCost;
  state.totalCost = state.totalTax + state.subTotalCost;
  state.totalProducts = state.products.length;
};

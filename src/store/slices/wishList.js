import { createSlice } from "@reduxjs/toolkit";

export const initialWishListState = {
  products: [],
};

const wishListSlice = createSlice({
  name: "wishList",
  initialState: initialWishListState,
  reducers: {
    addProductToWishList: (state, action) => {
      const existingProduct = state.products.find(
        (p) => p.id === action.payload
      );

      if (!existingProduct) {
        state.products.push(action.payload);
      }
    },
    removeProductFromWishList: (state, action) => {
      state.products = state.products.filter((p) => p !== action.payload);
    },
  },
});

export const wishListActions = wishListSlice.actions;
export default wishListSlice.reducer;

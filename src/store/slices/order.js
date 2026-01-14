import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  address: {},
  payment: {},
  products: {},
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    saveAddress: (state, action) => {
      state.address = action.payload;
    },
    savePayment: (state, action) => {
      state.payment = action.payload;
    },
    placeOrder: (state, action) => {
      state.products = action.payload;
    },
  },
});

export const orderActions = orderSlice.actions;
export default orderSlice.reducer;

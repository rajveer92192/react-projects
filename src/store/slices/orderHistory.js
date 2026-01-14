import { createSlice } from "@reduxjs/toolkit";

export const initialOrderHistoryState = {
  orders: [],
};

const orderHistorySlice = createSlice({
  name: "orderHistory",
  initialState: initialOrderHistoryState,
  reducers: {
    saveOrdersInHistory: (state, action) => {
      state.orders.push({
        id: crypto.randomUUID(),
        orderDetails: action.payload,
      });
    },
  },
});

export const orderHistoryActions = orderHistorySlice.actions;
export default orderHistorySlice.reducer;

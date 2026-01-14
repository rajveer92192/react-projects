import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: {}
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    registerUser: (state, action) => {
      state.user = action.payload;
      state.user.id = crypto.randomUUID();
    },
    logOutUser: () => {
      return initialState;
    }
  },
});

export const userActions = userSlice.actions;
export default userSlice.reducer;

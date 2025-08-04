import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  product: [],
};

export const ProductSlice = createSlice({
  name: "PRODUCT",
  initialState,
  reducers: {
    getAllProduct(state, action) {
      state.product = action.payload;
    },
  },
});

export const { getAllProduct,  } = ProductSlice.actions;

export default ProductSlice.reducer;

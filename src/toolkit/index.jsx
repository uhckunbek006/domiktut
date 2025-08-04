import { configureStore } from "@reduxjs/toolkit";
import ProductSlice from "./productSlice";
import favoriteSlice from "./FavorivteSlice";

export const store = configureStore({
  reducer: {
    domikRed: ProductSlice,
    favReducer: favoriteSlice,
  },
});

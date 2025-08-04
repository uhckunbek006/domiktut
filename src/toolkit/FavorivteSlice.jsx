import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  favorite: JSON.parse(localStorage.getItem("favorite")) || [],
};

export const favoriteSlice = createSlice({
  name: "FAVORITE",
  initialState,
  reducers: {
    AddToFavorite(state, action) {
      let res = state.favorite.find(
        (el) => el && el._id === action.payload._id
      );
      if (!res) {
        state.favorite.push(action.payload);
        localStorage.setItem("favorite", JSON.stringify(state.favorite));
      }
    },
  },
});
export const { AddToFavorite } = favoriteSlice.actions;
export default favoriteSlice.reducer;

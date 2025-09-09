import { createSlice } from "@reduxjs/toolkit";

// Load favorites from localStorage (if any)
const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];

const frvtSlice = createSlice({
  name: "fvrt",
  initialState: {
    favorites: storedFavorites
  },
  reducers: {
    addTofvrt: (state, action) => {
      const exists = state.favorites.find((item) => item.id === action.payload.id);
      if (!exists) {
        state.favorites.push(action.payload);
        localStorage.setItem("favorites", JSON.stringify(state.favorites));
      }
    },
    removeFromfvrt: (state, action) => {
      state.favorites = state.favorites.filter(
        (item) => item.id !== action.payload
      );
      localStorage.setItem("favorites", JSON.stringify(state.favorites));
    }
  }
});

export const { addTofvrt, removeFromfvrt } = frvtSlice.actions;
export default frvtSlice.reducer;

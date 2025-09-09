import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchRecipe = createAsyncThunk('recipes/fetchRecipe', async () => {
  const result = await axios.get('https://dummyjson.com/recipes');
  sessionStorage.setItem("allrecipe", JSON.stringify(result.data.recipes));
  return result.data.recipes;
});

const recipeSlice = createSlice({
  name: 'recipes',
  initialState: {
    allRecipe: [],
    filteredRecipe: [],
    searchQuery: "",
    loading: false,
    errorMsg: ""
  },
  reducers: {
    searchRecipe: (state, action) => {
      const query = action.payload.trim().toLowerCase();
      state.searchQuery = action.payload;

      state.filteredRecipe = state.allRecipe.filter(recipe => {
        const name = recipe?.name?.toString().toLowerCase() || "";
        const mealType = recipe?.mealType?.toString().toLowerCase() || "";
        return name.includes(query) || mealType.includes(query);
      });
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRecipe.fulfilled, (state, action) => {
        state.allRecipe = action.payload;
        state.filteredRecipe = action.payload;
        state.loading = false;
        state.errorMsg = "";
      })
      .addCase(fetchRecipe.pending, (state) => {
        state.allRecipe = [];
        state.filteredRecipe = [];
        state.loading = true;
        state.errorMsg = "";
      })
      .addCase(fetchRecipe.rejected, (state) => {
        state.allRecipe = [];
        state.filteredRecipe = [];
        state.loading = false;
        state.errorMsg = "API call failed";
      });
  }
});

export const { searchRecipe } = recipeSlice.actions;
export default recipeSlice.reducer;

import { configureStore } from "@reduxjs/toolkit";
import recipeSlice from './slices/recipeSlice'
import fvrtSlice from './slices/fvrtSlice'

const recipeStore =configureStore({
    reducer:{
      recipeReducer:recipeSlice,
      fvrtReducer:fvrtSlice
    }
})
export default recipeStore
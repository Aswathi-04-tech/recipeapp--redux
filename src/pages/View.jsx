import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addTofvrt } from "../Redux/slices/fvrtSlice";

const View = () => {
  const dispatch = useDispatch();

 
  const userFvrt = useSelector((state) => state.fvrtReducer.favorites);

  const [recipe, setRecipe] = useState({});
  const { id } = useParams();
  const { allRecipe } = useSelector((state) => state.recipeReducer);

 
  useEffect(() => {
    let storedRecipes = [];

    if (allRecipe && allRecipe.length > 0) {
      storedRecipes = allRecipe;
    } else if (sessionStorage.getItem("allRecipe")) {
      storedRecipes = JSON.parse(sessionStorage.getItem("allRecipe"));
    }

    if (storedRecipes.length > 0) {
      const found = storedRecipes.find((item) => String(item.id) === id);
      if (found) setRecipe(found);
    }
  }, [allRecipe, id]);


  const handleFvrt = () => {
    const existingFvrt = userFvrt?.find((item) => String(item.id) === id);

    if (existingFvrt) {
      alert("Recipe already exists in Favorites");
    } else {
      dispatch(addTofvrt(recipe));
      alert("Recipe added to Favorites");
    }
  };

  return (
    <>
      <Header />
      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Image + Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white rounded-2xl shadow-lg p-6 mt-8">
          {/* Image */}
          <div className="flex justify-center">
            <img
              src={recipe?.image}
              alt={recipe?.name || "Recipe"}
              className="w-full max-w-sm rounded-xl shadow-md object-cover"
            />
          </div>

          {/* Recipe Info */}
          <div className="space-y-4">
            <h3 className="text-gray-500 text-sm">RID: {recipe?.id}</h3>
            <h1 className="text-3xl font-extrabold text-gray-900">
              {recipe?.name || "Untitled Recipe"}
            </h1>
            <p className="text-lg text-gray-700">
              <span className="font-semibold">Meal Type:</span>{" "}
              {recipe?.mealType || "N/A"}
            </p>
            <p className="text-lg text-gray-700">
              <span className="font-semibold">Cook Time:</span>{" "}
              {recipe?.cookTimeMinutes || "N/A"}
            </p>
          </div>
        </div>

        {/* Ingredients */}
        <div className="mt-10 bg-white rounded-2xl shadow-md p-6">
          <h1 className="text-2xl font-semibold mb-4">🧾 Ingredients</h1>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            {recipe?.ingredients?.length > 0 ? (
              recipe.ingredients.map((item, index) => (
                <li key={index} className="pl-1">
                  {item}
                </li>
              ))
            ) : (
              <li>No ingredients available</li>
            )}
          </ul>
        </div>

        {/* Instructions */}
        <div className="mt-10 bg-white rounded-2xl shadow-md p-6">
          <h1 className="text-2xl font-semibold mb-4">Instructions</h1>
          <p className="text-gray-700 leading-relaxed">
            {recipe?.instructions || "No instructions available"}
          </p>
        </div>

        {/* Action Button */}
        <div className="flex justify-center mt-10">
          <button
            onClick={handleFvrt}
            className="bg-gradient-to-r from-red-600 to-blue-800 text-white px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition transform font-semibold"
          >
            Add to Favorites
          </button>
        </div>
      </div>
    </>
  );
};

export default View;

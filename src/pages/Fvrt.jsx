import React from "react";
import Header from "../components/Header";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { removeFromfvrt } from "../Redux/slices/fvrtSlice";

const Fvrt = () => {
  const dispatch = useDispatch();
  const userFvrt = useSelector((state) => state.fvrtReducer.favorites);

  const handleRemove = (id) => {
    dispatch(removeFromfvrt(id));
    alert("Removed from favorites");
  };

  return (
    <>
      <Header />
      <div className="px-5 pt-24">
        {userFvrt?.length > 0 ? (
          <>
            <h1 className="text-4xl font-bold mb-8">My Favorites </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {userFvrt.map((recipe) => (
                <div
                  key={recipe?.id}
                  className="rounded-xl border p-4 shadow-md border-red-500 bg-white hover:scale-105 transition-transform"
                >
                  <img
                    src={
                      recipe?.image ||
                      "https://t3.ftcdn.net/jpg/14/32/02/80/360_F_1432028047_VSuyEJc9rQu7gAt1LRmB5JIjyioe7VUI.jpg"
                    }
                    alt={recipe?.name}
                    className="w-full h-40 object-cover rounded-lg mb-3"
                  />
                  <div className="text-center">
                    <h3 className="text-xl font-bold mb-2">{recipe?.name}</h3>

                    <Link
                      to={`/${recipe?.id}/view`}
                      className="bg-red-600 hover:bg-red-700 transition text-white px-4 py-2 rounded-lg inline-block mb-3"
                    >
                      View Recipe
                    </Link>

                    <button
                      onClick={() => handleRemove(recipe?.id)}
                      className="text-red-600 text-2xl hover:scale-110 transition m-4"
                      title="Remove from Favorites"
                    >

                      <i className="fa-solid fa-heart-circle-xmark"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-col justify-center items-center h-screen text-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4076/4076507.png"
              alt="Empty"
              className="w-40 mb-4 opacity-80"
            />
            <h1 className="text-2xl font-semibold text-gray-600">
              Your favorites list is empty
            </h1>
          </div>
        )}
      </div>
    </>
  );
};

export default Fvrt;

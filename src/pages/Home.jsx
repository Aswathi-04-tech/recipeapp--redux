import React, { useEffect, useState } from 'react';
import Footer from '../components/Footer';
import Header from '../components/Header';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRecipe, searchRecipe } from '../Redux/slices/recipeSlice';

const Home = () => {
  const dispatch = useDispatch();
  const { filteredRecipe, loading, errorMsg, searchQuery } = useSelector(
    state => state.recipeReducer
  );

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  const totalPage = Math.ceil(filteredRecipe?.length / productsPerPage);
  const lastIndex = currentPage * productsPerPage;
  const firstIndex = lastIndex - productsPerPage;
  const visibleRecipes = filteredRecipe?.slice(firstIndex, lastIndex);

  useEffect(() => {
    dispatch(fetchRecipe());
  }, [dispatch]);

  const navigateToNext = () => {
    if (currentPage < totalPage) setCurrentPage(currentPage + 1);
  };

  const navigateToBack = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <>
      <Header />

      {/* Hero Section with Search Bar */}
      <header className="flex flex-col items-center justify-center py-12 bg-gray-900">
        <h1 className="text-4xl md:text-6xl font-bold text-amber-300 drop-shadow-lg mb-6">
          RECIPE BOOK
        </h1>

        {/* Search Bar */}
        <div className="w-full max-w-md flex">
          <input
            type="text"
            placeholder="Search recipes..."
            value={searchQuery}
            onChange={(e) => {
              dispatch(searchRecipe(e.target.value));
              setCurrentPage(1); // Reset to first page on search
            }}
            className="flex-1 px-4 py-2 rounded-l-lg outline-none border bg-white border-red-300 text-gray-800"
          />
          <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-r-lg">
            Search
          </button>
        </div>
      </header>

      {/* Cards Section */}
      {loading ? (
        <div className='flex justify-content items-center text-lg'>
      <img width={"200px"} height={"200px"} src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Loading_icon.gif" alt="" />
      Loading.....
    </div>
      ) : (
        <div className="p-6 bg-black min-h-[60vh]">
          {visibleRecipes?.length > 0 ? (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {visibleRecipes.map((recipe) => (
                <div
                  key={recipe.id}
                  className="rounded border p-4 shadow border-red-500 shadow-red-800 bg-white hover:scale-105 transition-transform"
                >
                  <img
                    className="rounded mb-3 w-full h-40 object-cover"
                    src={
                      recipe.image ||
                      'https://t3.ftcdn.net/jpg/14/32/02/80/360_F_1432028047_VSuyEJc9rQu7gAt1LRmB5JIjyioe7VUI.jpg'
                    }
                    alt={recipe.name}
                  />
                  <div className="text-center">
                    <h3 className="text-xl text-black font-bold mb-2">
                      {recipe.name}
                    </h3>
                    <Link
                      to={`/${recipe.id}/view`}
                      className="bg-red-700 hover:bg-black transition rounded px-4 py-2 text-white inline-block"
                    >
                      View Recipe
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex justify-center items-center text-red-500 text-lg font-semibold h-60">
              Recipe not found
            </div>
          )}

          {/* Pagination */}
          {totalPage > 1 && (
            <div className="flex justify-center items-center text-2xl text-white mt-10 gap-4">
              <span
                onClick={navigateToBack}
                className={`cursor-pointer ${currentPage === 1 ? 'opacity-50' : ''}`}
              >
                <i className="fa-solid fa-backward"></i>
              </span>
              <span>
                {currentPage} of {totalPage}
              </span>
              <span
                onClick={navigateToNext}
                className={`cursor-pointer ${currentPage === totalPage ? 'opacity-50' : ''}`}
              >
                <i className="fa-solid fa-forward"></i>
              </span>
            </div>
          )}
        </div>
      )}

      {errorMsg && <p className="text-red-500 text-center py-4">{errorMsg}</p>}

      <Footer />
    </>
  );
};

export default Home;

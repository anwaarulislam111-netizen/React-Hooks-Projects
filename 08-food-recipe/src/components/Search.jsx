import { useState } from "react";

function Search() {
  const [search, setSearch] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [category, setCategory] = useState("All");

  const searchRecipe = async () => {
    if (!search.trim()) return;

    setLoading(true);
    setSearched(true);

    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`,
      );

      const data = await response.json();

      setRecipes(data.meals || []);
      console.log(data.meals);
      setSelectedRecipe(null);
      setSearch("");
    } catch (error) {
      console.error(error);
      setRecipes([]);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-yellow-50 to-red-100 py-10">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-5xl font-extrabold text-center text-orange-600 mb-3">
          🍽️ Food Recipe App
        </h1>

        <p className="text-center text-gray-600 mb-10 text-lg">
          Discover delicious recipes from around the world 🌍
        </p>

        <div className="flex justify-center gap-3 mb-10">
          <input
            type="text"
            placeholder="🔍 Search your favorite recipe..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                searchRecipe();
              }
            }}
            className="w-full max-w-lg border border-gray-300 rounded-xl px-5 py-3 shadow-md focus:outline-none focus:ring-4 focus:ring-orange-300"
          />

          <button
            onClick={searchRecipe}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 rounded-xl shadow-lg transition duration-300"
          >
            Search
          </button>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-gray-300 rounded-xl px-4 py-3 bg-white shadow-md"
          >
            <option value="All">All</option>
            <option value="Beef">Beef</option>
            <option value="Chicken">Chicken</option>
            <option value="Dessert">Dessert</option>
            <option value="Lamb">Lamb</option>
            <option value="Pasta">Pasta</option>
            <option value="Seafood">Seafood</option>
            <option value="Vegetarian">Vegetarian</option>
            <option value="Vegan">Vegan</option>
          </select>
        </div>

        {loading && (
          <p className="text-center text-orange-600 text-lg font-semibold mb-6">
            🍳 Loading recipes...
          </p>
        )}

        {searched && !loading && recipes.length === 0 && (
          <p className="text-center text-red-500 text-xl">
            No recipes found 😔
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {recipes
            .filter((recipe) => {
              if (category === "All") return true;
              return recipe.strCategory === category;
            })
            .map((recipe) => (
              <div
                key={recipe.idMeal}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <img
                  src={recipe.strMealThumb}
                  alt={recipe.strMeal}
                  className="w-full h-56 object-cover"
                />

                <div className="p-5">
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">
                    {recipe.strMeal}
                  </h2>

                  <p className="text-gray-500 text-sm">
                    🍽️ {recipe.strCategory}
                  </p>

                  <p className="text-gray-500 text-sm">🌍 {recipe.strArea}</p>

                  <button
                    onClick={() => setSelectedRecipe(recipe)}
                    className="mt-5 w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold transition duration-300"
                  >
                    View Recipe
                  </button>
                </div>
              </div>
            ))}
        </div>

        {selectedRecipe && (
          <div className="bg-white rounded-2xl shadow-2xl p-8 mt-12">
            <h2 className="text-4xl font-bold text-center text-orange-600">
              {selectedRecipe.strMeal}
            </h2>

            <img
              src={selectedRecipe.strMealThumb}
              alt={selectedRecipe.strMeal}
              className="w-full max-w-lg mx-auto rounded-xl mt-6 shadow-lg"
            />

            <div className="grid md:grid-cols-2 gap-10 mt-8">
              <div>
                <h3 className="text-2xl font-bold mb-3">📖 Instructions</h3>

                <p className="text-gray-700 leading-7 whitespace-pre-line">
                  {selectedRecipe.strInstructions}
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-3">🥩 Ingredients</h3>

                <ul className="space-y-2">
                  {Array.from({ length: 20 }, (_, i) => {
                    const ingredient = selectedRecipe[`strIngredient${i + 1}`];
                    const measure = selectedRecipe[`strMeasure${i + 1}`];

                    if (!ingredient || ingredient.trim() === "") return null;

                    return (
                      <li key={i} className="bg-orange-50 p-2 rounded-lg">
                        ✅ {measure} {ingredient}
                      </li>
                    );
                  })}
                </ul>

                {selectedRecipe.strYoutube && (
                  <a
                    href={selectedRecipe.strYoutube}
                    target="_blank"
                    rel="noreferrer"
                    className="block mt-6 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl text-center font-semibold transition"
                  >
                    ▶️ Watch on YouTube
                  </a>
                )}

                <button
                  onClick={() => setSelectedRecipe(null)}
                  className="w-full mt-4 bg-gray-700 hover:bg-gray-800 text-white py-3 rounded-xl transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Search;

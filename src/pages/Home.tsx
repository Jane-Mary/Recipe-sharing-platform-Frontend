// src/pages/Home.tsx
import RecipeCard from "../Components/RecipeCard";
import type { Recipe } from "../types";

const sampleRecipes: Recipe[] = [
  { id: "1", title: "Spaghetti Bolognese", image: "https://via.placeholder.com/150", ingredients: [], steps: [], cookingTime: "30 min", rating: 4 },
  { id: "2", title: "Vegan Salad", image: "https://via.placeholder.com/150", ingredients: [], steps: [], cookingTime: "15 min", rating: 5 },
  { id: "3", title: "Chicken Curry", image: "https://via.placeholder.com/150", ingredients: [], steps: [], cookingTime: "45 min", rating: 3 },
];

const Home: React.FC = () => {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Popular Recipes</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        {sampleRecipes.map(recipe => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};

export default Home;

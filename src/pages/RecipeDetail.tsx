// src/pages/RecipeDetail.tsx
import { useParams } from "react-router-dom";
import type { Recipe } from "../types";

const RecipeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const sampleRecipe: Recipe = {
    id: id || "0",
    title: "Sample Recipe",
    image: "https://via.placeholder.com/300",
    ingredients: ["Ingredient 1", "Ingredient 2"],
    steps: ["Step 1", "Step 2"],
    cookingTime: "30 min",
    rating: 4,
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>{sampleRecipe.title}</h1>
      <img src={sampleRecipe.image} alt={sampleRecipe.title} style={{ width: "300px" }} />
      <h2>Ingredients</h2>
      <ul>{sampleRecipe.ingredients.map((i, idx) => <li key={idx}>{i}</li>)}</ul>
      <h2>Preparation Steps</h2>
      <ol>{sampleRecipe.steps.map((s, idx) => <li key={idx}>{s}</li>)}</ol>
      <p>Cooking Time: {sampleRecipe.cookingTime}</p>
      <p>Rating: {sampleRecipe.rating} / 5</p>
    </div>
  );
};

export default RecipeDetail;

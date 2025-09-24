// src/components/RecipeCard.tsx
import { Link } from "react-router-dom";
import type { Recipe } from "../types";

interface Props {
  recipe: Recipe;
}

const RecipeCard: React.FC<Props> = ({ recipe }) => {
  return (
    <div style={{ width: "200px", border: "1px solid #ddd", borderRadius: "8px", overflow: "hidden" }}>
      <img src={recipe.image} alt={recipe.title} style={{ width: "100%", height: "150px", objectFit: "cover" }} />
      <div style={{ padding: "0.5rem" }}>
        <h3>{recipe.title}</h3>
        <Link to={`/recipe/${recipe.id}`} style={{ color: "blue" }}>View Details</Link>
      </div>
    </div>
  );
};

export default RecipeCard;

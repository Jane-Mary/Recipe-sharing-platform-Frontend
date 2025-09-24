// src/types/index.ts
export interface Recipe {
  id: string;
  title: string;
  image: string;
  ingredients: string[];
  steps: string[];
  cookingTime: string;
  rating: number;
  category?: string;
  cuisine?: string;
  difficulty?: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  favorites: Recipe[];
  recipes: Recipe[];
}

// src/pages/Profile.tsx
import type { User, Recipe } from "../types";

const sampleUser: User = {
  id: "1",
  username: "John Doe",
  email: "john@example.com",
  favorites: [],
  recipes: [],
};

const Profile: React.FC = () => {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>{sampleUser.username}'s Profile</h1>
      <h2>Published Recipes</h2>
      <div>{sampleUser.recipes.map((r: Recipe) => <p key={r.id}>{r.title}</p>)}</div>
      <h2>Favorites</h2>
      <div>{sampleUser.favorites.map((r: Recipe) => <p key={r.id}>{r.title}</p>)}</div>
    </div>
  );
};

export default Profile;

// src/components/Navbar.tsx
import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
  return (
    <nav style={{ padding: "1rem", display: "flex", justifyContent: "space-between" }}>
      <Link to="/">RecipeShare</Link>
      <div>
        <Link to="/add" style={{ margin: "0 1rem" }}>Add Recipe</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/login" style={{ marginLeft: "1rem" }}>Login</Link>
      </div>
    </nav>
  );
};

export default Navbar;

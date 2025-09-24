import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import RecipeDetail from "./pages/RecipeDetail";
import AddRecipe from "./pages/AddRecipe";
import Profile from "./pages/Profile";
// import Login from "./pages/Login";

// Components
import Navbar from "./Components/Navbar";

const App: React.FC = () => {
  return (
    <Router>
      <Navbar />
      <main style={{ padding: "2rem" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />
          <Route path="/add" element={<AddRecipe />} />
          <Route path="/profile" element={<Profile />} />
          {/* <Route path="/login" element={<Login />} /> */}
        </Routes>
      </main>
    </Router>
  );
};

export default App;




// src/pages/AddRecipe.tsx
const AddRecipe: React.FC = () => {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Add a New Recipe</h1>
      <form>
        <input type="text" placeholder="Recipe Title" required /><br/><br/>
        <input type="file" /><br/><br/>
        <textarea placeholder="Ingredients" required /><br/><br/>
        <textarea placeholder="Preparation Steps" required /><br/><br/>
        <input type="text" placeholder="Cooking Time" /><br/><br/>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AddRecipe;

import {Navigate, Route, Routes } from "react-router";
import ProtectedRoute from "./components/ProtectedRoute";
import CollectionsPage from "./pages/CollectionsPage";
import EditRecipePage from "./pages/EditRecipePage";
import FavoritesPage from "./pages/FavoritesPage";
import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import MyRecipesPage from "./pages/MyRecipesPage";
import NewRecipePage from "./pages/NewRecipePage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import Register from "./pages/Register";

const App = () => {
  return (
      <Routes>
        {/* Public Routes (No Header or Drawer) */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Authenticated Routes (Renders Header + Drawer via ProtectedRoute) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/my-recipes" element={<MyRecipesPage />} />
          <Route path="/recipes/new" element={<NewRecipePage />} />
          <Route path="/recipes/:id" element={<RecipeDetailPage />} />
          <Route path="/recipes/:id/edit" element={<EditRecipePage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
  );
};

export default App;
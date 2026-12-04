import { Route, Routes } from "react-router";
import ProtectedRoute from "./components/ProtectedRoute";
import { useRecipeStore } from "./store/useRecipeStore";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { Home } from "./pages/Home";

function App() {
  const receipes = useRecipeStore((s) => s.items);
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home />
        }
      />
      <Route
        path="/protected"
        element={
          <ProtectedRoute>
            <div>Protected</div>{" "}
          </ProtectedRoute>
        }
      />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

export default App;

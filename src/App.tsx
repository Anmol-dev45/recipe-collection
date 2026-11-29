import { Route, Routes } from "react-router";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<div>Home</div>} />
      <Route
        path="/protected"
        element={
          <ProtectedRoute>
            <div>Protected</div>{" "}
          </ProtectedRoute>
        }
      />
      <Route path="/login" element={<div>Login</div>} />
    </Routes>
  );
}

export default App;

import { Navigate, Route, Routes } from "react-router-dom";
import ThemeToggle from "./components/ThemeToggle";
import { useAuth } from "./context/authContext";
import Register from "./pages/Register";
import Login from "./pages/Login";
import TodoPage from "./pages/TodoPage";

function App() {
  const { isLoggedIn } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={
          isLoggedIn ? (
            <Navigate to="/" replace />
          ) : (
            <div>
              <ThemeToggle />
              <Login />
            </div>
          )
        }
      />
      <Route
        path="/register"
        element={
          isLoggedIn ? (
            <Navigate to="/" replace />
          ) : (
            <div>
              <ThemeToggle />
              <Register />
            </div>
          )
        }
      />
      <Route
        path="/"
        element={isLoggedIn ? <TodoPage /> : <Navigate to="/login" replace />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;

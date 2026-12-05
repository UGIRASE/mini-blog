
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/useAuth";

// Pages
import Signup from "./pages/signup";
import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost";

// Components
import Navbar from "./components/Navbar";
import ProtectedRouter from "./components/ProtectedRouter";

function App() {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return (
      <main className="page-shell">
        <p className="status-message">Loading miniblog...</p>
      </main>
    );
  }

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <Navigate
              to={currentUser ? "/dashboard" : "/login"}
              replace
            />
          }
        />

        <Route path="/signup" element={<Signup />} />

        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRouter>
              <Dashboard />
            </ProtectedRouter>
          }
        />

        <Route
          path="/create-post"
          element={
            <ProtectedRouter>
              <CreatePost />
            </ProtectedRouter>
          }
        />

        <Route
          path="/edit-post/:postId"
          element={
            <ProtectedRouter>
              <EditPost />
            </ProtectedRouter>
          }
        />

        <Route
          path="*"
          element={
            <Navigate
              to={currentUser ? "/dashboard" : "/login"}
              replace
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


import { Navigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function ProtectedRouter({ children }) {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return <main className="page-shell"><p className="status-message">Checking your account...</p></main>;
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRouter;

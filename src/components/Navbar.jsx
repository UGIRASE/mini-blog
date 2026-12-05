
import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";
import { useAuth } from "../context/useAuth";

function Navbar() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("LOGOUT ERROR:", error);
      alert("Failed to sign out. Please try again.");
    }
  };

  return (
    <header className="site-header">
      <nav className="navbar">
        <Link to="/" className="brand">
          <span className="brand-mark">B</span>
          Mini Blog
        </Link>

        <div className="navbar-actions">
          {currentUser ? (
            <>
              <span className="user-label">
                Welcome, {currentUser.displayName || currentUser.email}
              </span>

              <Link to="/dashboard">
                <button>Dashboard</button>
              </Link>

              <button onClick={handleLogout}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <button>Login</button>
              </Link>

              <Link to="/register">
                <button>Register</button>
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

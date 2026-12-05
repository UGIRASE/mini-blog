
import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth, db } from "../services/firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);
      const result = await createUserWithEmailAndPassword(
        auth, email.trim(), password
      );

      await updateProfile(result.user, {
        displayName: name.trim()
      });

      await setDoc(doc(db, "users", result.user.uid), {
        uid: result.user.uid,
        name: name.trim(),
        email: email.trim(),
        createdAt: serverTimestamp()
      });

      navigate("/dashboard");
    } catch (err) {
      console.error("REGISTRATION ERROR:", err);
      setError(err.code === "auth/email-already-in-use"
        ? "An account already exists for this email."
        : err.message || "Could not create your account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <Link className="brand auth-brand" to="/login">
        <span className="brand-mark">m</span><span>miniblog</span>
      </Link>
      <section className="auth-card">
        <p className="eyebrow">START SOMETHING GOOD</p>
        <h1>Create your account</h1>
        <p className="form-intro">A home for the thoughts worth sharing.</p>

        <form className="auth-form" onSubmit={handleRegister}>
          <label htmlFor="signup-name">Your name</label>
          <input
            id="signup-name"
            autoComplete="name"
            placeholder="Full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={100}
            required
            disabled={loading}
          />
          <label htmlFor="signup-email">Email</label>
          <input
            id="signup-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            disabled={loading}
          />
          <label htmlFor="signup-password">Password</label>
          <input
            id="signup-password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 6 characters"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={6}
            required
            disabled={loading}
          />
          {error && <p className="error-message" role="alert">{error}</p>}
          <button className="button button-primary auth-submit" type="submit" disabled={loading}>
            {loading ? <><span className="spinner spinner-light" /> Creating account...</> : "Create account"}
          </button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
      </section>
      <p className="auth-footnote">A quiet place for good ideas.</p>
    </main>
  );
}

export default Register;

import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import { loginUser } from "../services/api";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const tokens = await loginUser(email, password);
      localStorage.setItem("access_token", tokens.access_token);
      localStorage.setItem("refresh_token", tokens.refresh_token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  }

  return (
    <main className="page page-auth">
      <section className="card">
        <h1>Welcome Back</h1>
        <p className="muted">Use your credentials to access protected task APIs.</p>

        <form onSubmit={handleSubmit} className="stack">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>
        </form>

        {error && <p className="msg-error">{error}</p>}

        <p className="muted">
          Need an account? <Link to="/register">Register</Link>
        </p>
      </section>
    </main>
  );
}

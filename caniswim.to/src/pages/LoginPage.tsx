import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./auth.css";

const BACKEND_API =
  import.meta.env.VITE_BACKEND_API_URL || "http://localhost:8000/api";

interface LoginPageProps {
  onSuccess?: (data: {
    user: { id: number; username: string; avatar?: string };
    accessToken: string;
  }) => void;
  onSwitchToSignup?: () => void;
}

export function LoginPage({ onSuccess, onSwitchToSignup }: LoginPageProps) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!username.trim() || !password) {
      setError("Please enter both your username and password.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(BACKEND_API + "/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username: username.trim(), password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Invalid credentials");
      }

      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("user", JSON.stringify(data.user));
      onSuccess?.(data);
      navigate("/");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-shell">
        <section className="auth-brand">
          <div className="auth-brand__content">
            <div className="auth-eyebrow">
              <span className="auth-eyebrow__dot" />
              TORONTO WATER QUALITY
            </div>
            <h1>
              CanISwim<span>.TO</span>
            </h1>
            <p>
              Sign in to access your saved Toronto beaches, indoor pools, and
              real-time water quality alerts.
            </p>
          </div>

          <div className="auth-brand__pills">
            <span className="auth-pill">Saved Swim Spots</span>
            <span className="auth-pill">Live E. coli Advisories</span>
            <span className="auth-pill">Pool Inspections</span>
          </div>

          <div className="auth-circle auth-circle--one" />
          <div className="auth-circle auth-circle--two" />
        </section>

        <section className="auth-panel">
          <div className="auth-header">
            <span className="auth-header__kicker">WELCOME BACK</span>
            <h2>Log in to your account</h2>
            <p>Enter your credentials to continue to the directory.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {error && <div className="auth-error">{error}</div>}

            <div className="auth-field">
              <label htmlFor="login-username">Username</label>
              <div className="auth-input-wrap">
                <input
                  id="login-username"
                  type="text"
                  autoComplete="username"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="login-password">Password</label>
              <div className="auth-input-wrap">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="auth-toggle-pw"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="auth-footer">
            Don&apos;t have an account?{" "}
            {onSwitchToSignup ? (
              <button
                type="button"
                className="auth-link-btn"
                onClick={onSwitchToSignup}
              >
                Create an account
              </button>
            ) : (
              <Link to="/signup">Create an account</Link>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

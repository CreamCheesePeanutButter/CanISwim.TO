import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import "./auth.css";

const BACKEND_API =
  import.meta.env.VITE_BACKEND_API_URL || "http://localhost:8000/api";

interface SignUpPageProps {
  onSuccess?: (data: {
    user: { id: number; username: string; avatar?: string };
    accessToken: string;
  }) => void;
  onSwitchToLogin?: () => void;
}

export function SignUpPage({ onSuccess, onSwitchToLogin }: SignUpPageProps) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!username.trim() || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(BACKEND_API + "/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username: username.trim(), password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Registration failed");
      }

      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("user", JSON.stringify(data.user));
      onSuccess?.(data);
      // Redirect to home page after successful registration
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
              JOIN CANISWIM.TO
            </div>
            <h1>
              Track every <span>swim spot</span> in Toronto.
            </h1>
            <p>
              Create a free account to bookmark your favorite beaches and pools
              across the city.
            </p>
          </div>

          <div className="auth-brand__pills">
            <span className="auth-pill">Bookmark Locations</span>
            <span className="auth-pill">Quick Filtering</span>
            <span className="auth-pill">Free Account</span>
          </div>

          <div className="auth-circle auth-circle--one" />
          <div className="auth-circle auth-circle--two" />
        </section>

        <section className="auth-panel">
          <div className="auth-header">
            <span className="auth-header__kicker">GET STARTED</span>
            <h2>Create your account</h2>
            <p>Choose a username and password to start saving locations.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {error && <div className="auth-error">{error}</div>}

            <div className="auth-field">
              <label htmlFor="signup-username">Username</label>
              <div className="auth-input-wrap">
                <input
                  id="signup-username"
                  type="text"
                  autoComplete="username"
                  placeholder="Choose a username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="signup-password">Password</label>
              <div className="auth-input-wrap">
                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="At least 6 characters"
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

            <div className="auth-field">
              <label htmlFor="signup-confirm">Confirm Password</label>
              <div className="auth-input-wrap">
                <input
                  id="signup-confirm"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <div className="auth-footer">
            Already have an account?{" "}
            {onSwitchToLogin ? (
              <button
                type="button"
                className="auth-link-btn"
                onClick={onSwitchToLogin}
              >
                Sign in
              </button>
            ) : (
              <a href="/login">Sign in</a>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

import React, { useState } from "react";
import { motion } from "framer-motion";
import PasswordField from "../components/PasswordField";

const API = "http://localhost:5000/api";

export default function Register({
  onSuccess,
  onSwitchToLogin
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Customer");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API}/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password,
          role
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Registration failed"
        );
      }

      onSuccess(data);
    } catch (error) {
      setError(
        error.message ||
          "Unable to connect to server"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page auth-page">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <div className="auth-shell signup-mode">
        <section className="auth-forms">
          <motion.form
            className="auth-form"
            onSubmit={submit}
            initial={{
              opacity: 0,
              x: 20
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              duration: 0.4
            }}
          >
            <div className="brand-mark">
              D
            </div>

            <h1>Create account</h1>

            <p className="muted">
              Choose your role and join DeskHub.
            </p>

            <label>Email</label>

            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />

            <label>Password</label>

            <PasswordField
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <label>Select role</label>

            <div className="role-grid">
              <button
                type="button"
                className={`role-card ${
                  role === "Customer"
                    ? "selected"
                    : ""
                }`}
                onClick={() =>
                  setRole("Customer")
                }
              >
                <strong>
                  Customer
                </strong>

                <span>
                  Create and view your tickets
                </span>
              </button>

              <button
                type="button"
                className={`role-card ${
                  role === "Agent"
                    ? "selected"
                    : ""
                }`}
                onClick={() =>
                  setRole("Agent")
                }
              >
                <strong>
                  Agent
                </strong>

                <span>
                  View and triage all tickets
                </span>
              </button>
            </div>

            <div className="auth-error-slot">
              {error && (
                <div className="error">
                  {error}
                </div>
              )}
            </div>

            <motion.button
              type="submit"
              className="primary-button"
              whileHover={{
                scale: 1.01
              }}
              whileTap={{
                scale: 0.98
              }}
              disabled={loading}
            >
              {loading
                ? "Creating..."
                : "Create Account"}
            </motion.button>

            <div className="auth-switch">
              <span className="muted">
                Already have an account?
              </span>

              <button
                type="button"
                className="link"
                onClick={onSwitchToLogin}
              >
                Sign In
              </button>
            </div>
          </motion.form>
        </section>

        <aside className="auth-panel">
          <div className="auth-panel-content">
            <div className="panel-logo">
              D
            </div>

            <h2>
              Already with us?
            </h2>

            <p>
              Sign in to continue to your DeskHub
              workspace.
            </p>

            <button
              type="button"
              className="panel-button"
              onClick={onSwitchToLogin}
            >
              Sign In
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}
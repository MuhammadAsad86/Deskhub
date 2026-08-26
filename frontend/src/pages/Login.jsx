import React, { useState } from "react";
import { motion } from "framer-motion";
import PasswordField from "../components/PasswordField";

const API = "http://localhost:5000/api";

export default function Login({
  onSuccess,
  onSwitchToRegister
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Login failed"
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

      <div className="auth-shell signin-mode">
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

            <h1>Welcome back</h1>

            <p className="muted">
              Sign in to your DeskHub workspace.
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
                ? "Signing In..."
                : "Sign In"}
            </motion.button>

            <div className="auth-switch">
              <span className="muted">
                Don't have an account?
              </span>

              <button
                type="button"
                className="link"
                onClick={onSwitchToRegister}
              >
                Create Account
              </button>
            </div>
          </motion.form>
        </section>

        <aside className="auth-panel">
          <div className="auth-panel-content">
            <div className="panel-logo">
              D
            </div>

            <h2>New to DeskHub?</h2>

            <p>
              Create your account and choose whether
              you are a Customer or Agent.
            </p>

            <button
              type="button"
              className="panel-button"
              onClick={onSwitchToRegister}
            >
              Create Account
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}
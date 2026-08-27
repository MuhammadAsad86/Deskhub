import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import PasswordField from "../components/PasswordField";

const API = import.meta.env.VITE_API_URL;

export default function Register({
  onSuccess,
  onSwitchToLogin
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Customer");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const shouldReduceMotion = useReducedMotion();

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

  const logoStyle = {
    width: "58px",
    height: "58px",
    minWidth: "58px",
    minHeight: "58px",
    aspectRatio: "1 / 1",
    borderRadius: "50%",
    overflow: "hidden",
    border: "1px solid rgba(255, 255, 255, 0.5)",
    boxShadow:
      "0 8px 24px rgba(0, 0, 0, 0.28), inset 0 1px 2px rgba(255, 255, 255, 0.35)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    padding: 0,
    background: "transparent"
  };

  const logoImageStyle = {
    width: "100%",
    height: "100%",
    display: "block",
    objectFit: "cover",
    objectPosition: "center",
    borderRadius: "50%",
    clipPath: "circle(50% at 50% 50%)",
    transform: "scale(1.32)"
  };

  return (
    <main className="page auth-page">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <motion.div
        className="auth-shell signup-mode"
        initial={
          shouldReduceMotion
            ? { opacity: 1 }
            : {
                opacity: 0,
                y: 20
              }
        }
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.6,
          ease: "easeOut"
        }}
      >
        <section className="auth-forms">
          <motion.form
            className="auth-form"
            onSubmit={submit}
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : {
                    opacity: 0,
                    x: 20
                  }
            }
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              duration: 0.5,
              ease: "easeOut"
            }}
          >
            <div
              className="brand-mark"
              style={logoStyle}
            >
              <img
                src="/deskhub-logo.png"
                alt="DeskHub"
                style={logoImageStyle}
              />
            </div>

            <h1>Create account</h1>

            <p className="muted">
              Choose your role and join DeskHub.
            </p>

            <label htmlFor="register-email">
              Email
            </label>

            <input
              id="register-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
              autoComplete="email"
            />

            <label htmlFor="register-password">
              Password
            </label>

            <PasswordField
              id="register-password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <label htmlFor="customer-role">
              Select role
            </label>

            <div className="role-grid">
              <motion.button
                id="customer-role"
                type="button"
                className={`role-card ${
                  role === "Customer"
                    ? "selected"
                    : ""
                }`}
                onClick={() =>
                  setRole("Customer")
                }
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : { scale: 1.01 }
                }
                whileTap={
                  shouldReduceMotion
                    ? {}
                    : { scale: 0.98 }
                }
                transition={{
                  duration: 0.15,
                  ease: "easeOut"
                }}
                aria-pressed={
                  role === "Customer"
                }
              >
                <strong>
                  Customer
                </strong>

                <span>
                  Create and view your tickets
                </span>
              </motion.button>

              <motion.button
                type="button"
                className={`role-card ${
                  role === "Agent"
                    ? "selected"
                    : ""
                }`}
                onClick={() =>
                  setRole("Agent")
                }
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : { scale: 1.01 }
                }
                whileTap={
                  shouldReduceMotion
                    ? {}
                    : { scale: 0.98 }
                }
                transition={{
                  duration: 0.15,
                  ease: "easeOut"
                }}
                aria-pressed={
                  role === "Agent"
                }
              >
                <strong>
                  Agent
                </strong>

                <span>
                  View and triage all tickets
                </span>
              </motion.button>
            </div>

            <div className="auth-error-slot">
              {error && (
                <div
                  className="error"
                  role="alert"
                >
                  {error}
                </div>
              )}
            </div>

            <motion.button
              type="submit"
              className="primary-button"
              whileHover={
                shouldReduceMotion
                  ? {}
                  : { scale: 1.02 }
              }
              whileTap={
                shouldReduceMotion
                  ? {}
                  : { scale: 0.97 }
              }
              transition={{
                duration: 0.15,
                ease: "easeOut"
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
            <div
              className="panel-logo"
              style={logoStyle}
            >
              <img
                src="/deskhub-logo.png"
                alt="DeskHub"
                style={logoImageStyle}
              />
            </div>

            <h2>
              Already with us?
            </h2>

            <p>
              Sign in to continue to your DeskHub
              workspace.
            </p>

            <motion.button
              type="button"
              className="panel-button"
              onClick={onSwitchToLogin}
              whileHover={
                shouldReduceMotion
                  ? {}
                  : { scale: 1.02 }
              }
              whileTap={
                shouldReduceMotion
                  ? {}
                  : { scale: 0.97 }
              }
              transition={{
                duration: 0.15,
                ease: "easeOut"
              }}
            >
              Sign In
            </motion.button>
          </div>
        </aside>
      </motion.div>
    </main>
  );
}
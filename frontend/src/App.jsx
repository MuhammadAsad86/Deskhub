import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const API = "http://localhost:5000/api";

const pageVariants = {
  hidden: {
    opacity: 0,
    y: 16
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut"
    }
  }
};

/* =========================================================
   AUTH
========================================================= */

function Auth({ onSuccess }) {
  const [signup, setSignup] = useState(false);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [role, setRole] = useState("Customer");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function switchMode(nextMode) {
    setError("");
    setSignup(nextMode);
  }

  async function submit(e) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const endpoint = signup ? "signup" : "login";

      const payload = signup
        ? {
            username,
            email,
            password,
            role
          }
        : {
            email,
            password
          };

      const response = await fetch(`${API}/auth/${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Authentication failed"
        );
      }

      onSuccess(data);
    } catch (error) {
      setError(
        error.message || "Unable to connect to server"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page auth-page">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <div
        className={`auth-shell ${
          signup ? "signup-mode" : ""
        }`}
      >
        {/* =================================================
            AUTH FORMS
        ================================================= */}

        <div className="auth-forms">
          <AnimatePresence mode="wait">
            {!signup ? (
              <motion.div
                key="signin"
                className="auth-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 0.18
                }}
              >
                <div className="brand-mark">
                  D
                </div>

                <h1>Welcome back</h1>

                <p className="muted">
                  Sign in to your DeskHub workspace.
                </p>

                <form onSubmit={submit}>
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

                  <div className="password-field">
                    <input
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) =>
                        setPassword(e.target.value)
                      }
                      required
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() =>
                        setShowPassword(
                          !showPassword
                        )
                      }
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                    >
                      {showPassword ? "◉" : "◌"}
                    </button>
                  </div>

                  <AnimatePresence>
                    {error && (
                      <motion.div
                        className="error"
                        initial={{
                          opacity: 0,
                          y: -5
                        }}
                        animate={{
                          opacity: 1,
                          y: 0
                        }}
                        exit={{
                          opacity: 0
                        }}
                      >
                        {error}
                      </motion.div>
                    )}
                  </AnimatePresence>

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
                      ? "Please wait..."
                      : "Sign In"}
                  </motion.button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="signup"
                className="auth-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 0.18
                }}
              >
                <div className="brand-mark">
                  D
                </div>

                <h1>Create account</h1>

                <p className="muted">
                  Choose your role and join DeskHub.
                </p>

                <form onSubmit={submit}>
                  <label>Username</label>

                  <input
                    type="text"
                    placeholder="Your username"
                    value={username}
                    onChange={(e) =>
                      setUsername(e.target.value)
                    }
                    required
                  />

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

                  <div className="password-field">
                    <input
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) =>
                        setPassword(e.target.value)
                      }
                      required
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() =>
                        setShowPassword(
                          !showPassword
                        )
                      }
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                    >
                      {showPassword ? "◉" : "◌"}
                    </button>
                  </div>

                  <label>Select role</label>

                  <div className="role-grid">
                    {["Customer", "Agent"].map(
                      (item) => (
                        <motion.button
                          type="button"
                          key={item}
                          whileHover={{
                            y: -2
                          }}
                          whileTap={{
                            scale: 0.98
                          }}
                          className={
                            role === item
                              ? "role-card selected"
                              : "role-card"
                          }
                          onClick={() =>
                            setRole(item)
                          }
                        >
                          <strong>
                            {item}
                          </strong>

                          <span>
                            {item ===
                            "Customer"
                              ? "Create and view your tickets"
                              : "View and triage all tickets"}
                          </span>
                        </motion.button>
                      )
                    )}
                  </div>

                  <AnimatePresence>
                    {error && (
                      <motion.div
                        className="error"
                        initial={{
                          opacity: 0,
                          y: -5
                        }}
                        animate={{
                          opacity: 1,
                          y: 0
                        }}
                        exit={{
                          opacity: 0
                        }}
                      >
                        {error}
                      </motion.div>
                    )}
                  </AnimatePresence>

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
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* =================================================
            BLUE PANEL
        ================================================= */}

        <div className="auth-panel">
          <div className="auth-panel-content">
            <div className="panel-logo">
              D
            </div>

            {!signup ? (
              <>
                <h2>New to DeskHub?</h2>

                <p>
                  Create your account and choose
                  whether you are a Customer or Agent.
                </p>

                <motion.button
                  className="panel-button"
                  whileHover={{
                    y: -2
                  }}
                  whileTap={{
                    scale: 0.97
                  }}
                  onClick={() =>
                    switchMode(true)
                  }
                >
                  Create Account
                </motion.button>
              </>
            ) : (
              <>
                <h2>Already with us?</h2>

                <p>
                  Sign in to continue to your
                  DeskHub workspace.
                </p>

                <motion.button
                  className="panel-button"
                  whileHover={{
                    y: -2
                  }}
                  whileTap={{
                    scale: 0.97
                  }}
                  onClick={() =>
                    switchMode(false)
                  }
                >
                  Sign In
                </motion.button>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

/* =========================================================
   CUSTOMER VIEW
========================================================= */

function CustomerView({ session, logout }) {
  const [tickets, setTickets] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium"
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadTickets() {
    try {
      const response = await fetch(
        `${API}/tickets`,
        {
          headers: {
            Authorization: `Bearer ${session.token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Could not load tickets"
        );
      }

      setTickets(data);
    } catch (error) {
      setError(error.message);
    }
  }

  useEffect(() => {
    loadTickets();
  }, []);

  async function createTicket(e) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        `${API}/tickets`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.token}`
          },
          body: JSON.stringify(form)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Could not create ticket"
        );
      }

      setForm({
        title: "",
        description: "",
        priority: "Medium"
      });

      await loadTickets();
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <div className="ambient ambient-one" />

      <header className="glass topbar">
        <div>
          <strong>DeskHub</strong>

          <span className="top-role">
            Customer
          </span>
        </div>

        <motion.button
          className="ghost-button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
          onClick={logout}
        >
          Sign Out
        </motion.button>
      </header>

      <motion.section
        className="dashboard-heading"
        variants={pageVariants}
        initial="hidden"
        animate="visible"
      >
        <span className="eyebrow">
          CUSTOMER WORKSPACE
        </span>

        <h2>Create a support ticket</h2>

        <p className="muted">
          Submit an issue and track its current
          status.
        </p>
      </motion.section>

      <section className="customer-grid">
        <motion.form
          className="glass panel"
          onSubmit={createTicket}
          variants={pageVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="section-title">
            <span className="icon-badge">
              +
            </span>

            <div>
              <h3>New Ticket</h3>

              <p>
                Provide the issue details.
              </p>
            </div>
          </div>

          <label>Title</label>

          <input
            value={form.title}
            onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value
              })
            }
            placeholder="Brief issue title"
            required
          />

          <label>Description</label>

          <textarea
            value={form.description}
            onChange={(e) =>
              setForm({
                ...form,
                description: e.target.value
              })
            }
            placeholder="Describe your issue"
            required
          />

          <label>Priority</label>

          <select
            value={form.priority}
            onChange={(e) =>
              setForm({
                ...form,
                priority: e.target.value
              })
            }
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          {error && (
            <div className="error">
              {error}
            </div>
          )}

          <motion.button
            className="primary-button"
            type="submit"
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
              : "Create Ticket"}
          </motion.button>
        </motion.form>

        <section className="ticket-section">
          <div className="section-title">
            <div>
              <span className="eyebrow">
                YOUR TICKETS
              </span>

              <h3>My Tickets</h3>
            </div>
          </div>

          <div className="ticket-list">
            <AnimatePresence>
              {tickets.length === 0 ? (
                <motion.div
                  className="glass empty-state"
                  initial={{
                    opacity: 0
                  }}
                  animate={{
                    opacity: 1
                  }}
                >
                  No tickets yet.
                </motion.div>
              ) : (
                tickets.map((ticket) => (
                  <motion.article
                    className="glass ticket-card"
                    key={ticket._id}
                    layout
                    initial={{
                      opacity: 0,
                      y: 12
                    }}
                    animate={{
                      opacity: 1,
                      y: 0
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.96
                    }}
                    transition={{
                      duration: 0.25
                    }}
                  >
                    <div className="ticket-top">
                      <div>
                        <h3>
                          {ticket.title}
                        </h3>

                        <p>
                          {ticket.description}
                        </p>
                      </div>

                      <span
                        className={`status ${ticket.status
                          .replaceAll(
                            " ",
                            "-"
                          )
                          .toLowerCase()}`}
                      >
                        {ticket.status}
                      </span>
                    </div>

                    <div className="ticket-meta">
                      <span>
                        Priority:{" "}
                        {ticket.priority}
                      </span>
                    </div>
                  </motion.article>
                ))
              )}
            </AnimatePresence>
          </div>
        </section>
      </section>
    </main>
  );
}

/* =========================================================
   AGENT VIEW
========================================================= */

function AgentView({ session, logout }) {
  const [tickets, setTickets] = useState([]);
  const [error, setError] = useState("");

  async function loadTickets() {
    try {
      const response = await fetch(
        `${API}/tickets`,
        {
          headers: {
            Authorization: `Bearer ${session.token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Could not load tickets"
        );
      }

      setTickets(data);
    } catch (error) {
      setError(error.message);
    }
  }

  useEffect(() => {
    loadTickets();
  }, []);

  async function updateStatus(id, status) {
    setError("");

    try {
      const response = await fetch(
        `${API}/tickets/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.token}`
          },
          body: JSON.stringify({
            status
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Status update failed"
        );
      }

      await loadTickets();
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <main className="page">
      <div className="ambient ambient-two" />

      <header className="glass topbar">
        <div>
          <strong>DeskHub</strong>

          <span className="top-role">
            Agent
          </span>
        </div>

        <motion.button
          className="ghost-button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
          onClick={logout}
        >
          Sign Out
        </motion.button>
      </header>

      <motion.section
        className="dashboard-heading"
        variants={pageVariants}
        initial="hidden"
        animate="visible"
      >
        <span className="eyebrow">
          AGENT WORKSPACE
        </span>

        <h2>Ticket triage</h2>

        <p className="muted">
          Review all tickets and move them
          through the required workflow.
        </p>
      </motion.section>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      <section className="ticket-list">
        <AnimatePresence>
          {tickets.length === 0 ? (
            <motion.div
              className="glass empty-state"
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
            >
              No tickets yet.
            </motion.div>
          ) : (
            tickets.map((ticket) => (
              <motion.article
                className="glass ticket-card"
                key={ticket._id}
                layout
                initial={{
                  opacity: 0,
                  y: 12
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                transition={{
                  duration: 0.25
                }}
              >
                <div className="ticket-top">
                  <div>
                    <h3>
                      {ticket.title}
                    </h3>

                    <p>
                      {ticket.description}
                    </p>
                  </div>

                  <span
                    className={`status ${ticket.status
                      .replaceAll(
                        " ",
                        "-"
                      )
                      .toLowerCase()}`}
                  >
                    {ticket.status}
                  </span>
                </div>

                <div className="ticket-meta">
                  <span>
                    Priority:{" "}
                    {ticket.priority}
                  </span>

                  {ticket.customerId?.email && (
                    <span>
                      Customer:{" "}
                      {
                        ticket.customerId
                          .email
                      }
                    </span>
                  )}
                </div>

                <div className="workflow">
                  <div
                    className={
                      ticket.status ===
                        "Open" ||
                      ticket.status ===
                        "In Progress" ||
                      ticket.status ===
                        "Resolved"
                        ? "step done"
                        : "step"
                    }
                  >
                    Open
                  </div>

                  <div
                    className={
                      ticket.status ===
                        "In Progress" ||
                      ticket.status ===
                        "Resolved"
                        ? "step done"
                        : "step"
                    }
                  >
                    In Progress
                  </div>

                  <div
                    className={
                      ticket.status ===
                      "Resolved"
                        ? "step done"
                        : "step"
                    }
                  >
                    Resolved
                  </div>
                </div>

                <div className="triage-actions">
                  {ticket.status ===
                    "Open" && (
                    <motion.button
                      className="action-button"
                      whileHover={{
                        y: -1
                      }}
                      whileTap={{
                        scale: 0.97
                      }}
                      onClick={() =>
                        updateStatus(
                          ticket._id,
                          "In Progress"
                        )
                      }
                    >
                      Move to In Progress
                    </motion.button>
                  )}

                  {ticket.status ===
                    "In Progress" && (
                    <motion.button
                      className="action-button success"
                      whileHover={{
                        y: -1
                      }}
                      whileTap={{
                        scale: 0.97
                      }}
                      onClick={() =>
                        updateStatus(
                          ticket._id,
                          "Resolved"
                        )
                      }
                    >
                      Resolve Ticket
                    </motion.button>
                  )}

                  {ticket.status ===
                    "Resolved" && (
                    <span className="resolved-label">
                      Resolved
                    </span>
                  )}
                </div>
              </motion.article>
            ))
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}

/* =========================================================
   APP
========================================================= */

export default function App() {
  const [session, setSession] =
    useState(() => {
      const savedSession =
        localStorage.getItem(
          "deskhub_session"
        );

      if (!savedSession) {
        return null;
      }

      try {
        return JSON.parse(
          savedSession
        );
      } catch {
        localStorage.removeItem(
          "deskhub_session"
        );

        return null;
      }
    });

  function handleLogin(data) {
    localStorage.setItem(
      "deskhub_session",
      JSON.stringify(data)
    );

    setSession(data);
  }

  function handleLogout() {
    localStorage.removeItem(
      "deskhub_session"
    );

    setSession(null);
  }

  if (!session) {
    return (
      <Auth onSuccess={handleLogin} />
    );
  }

  return session.user.role ===
    "Customer" ? (
    <CustomerView
      session={session}
      logout={handleLogout}
    />
  ) : (
    <AgentView
      session={session}
      logout={handleLogout}
    />
  );
}
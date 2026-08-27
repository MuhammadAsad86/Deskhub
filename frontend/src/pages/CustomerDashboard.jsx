import React, { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion
} from "framer-motion";
import TicketCard from "../components/TicketCard";

const API = import.meta.env.VITE_API_URL;

export default function CustomerDashboard({ session, logout }) {
  const [tickets, setTickets] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium"
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  async function loadTickets() {
    try {
      const response = await fetch(`${API}/tickets`, {
        headers: {
          Authorization: `Bearer ${session.token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Could not load tickets"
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
      const response = await fetch(`${API}/tickets`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.token}`
        },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Could not create ticket"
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
      <div className="ambient ambient-two" />

      <header className="glass topbar">
        <div>
          <strong>DeskHub</strong>

          <span className="top-role">
            Customer
          </span>
        </div>

        <motion.button
          className="ghost-button"
          whileHover={
            shouldReduceMotion
              ? {}
              : {
                  y: -1
                }
          }
          whileTap={
            shouldReduceMotion
              ? {}
              : {
                  scale: 0.97
                }
          }
          transition={{
            duration: 0.15,
            ease: "easeOut"
          }}
          onClick={logout}
        >
          Sign Out
        </motion.button>
      </header>

      <motion.section
        className="dashboard-heading"
        initial={
          shouldReduceMotion
            ? { opacity: 1 }
            : {
                opacity: 0,
                y: 16
              }
        }
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.5,
          ease: "easeOut"
        }}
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
          className="glass panel ticket-form"
          onSubmit={createTicket}
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : {
                  opacity: 0,
                  y: 16
                }
          }
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.5,
            delay: 0.05,
            ease: "easeOut"
          }}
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

          <label htmlFor="ticket-title">
            Title
          </label>

          <input
            id="ticket-title"
            type="text"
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

          <label htmlFor="ticket-description">
            Description
          </label>

          <textarea
            id="ticket-description"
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

          <label htmlFor="ticket-priority">
            Priority
          </label>

          <div className="select-shell">
            <select
              id="ticket-priority"
              className="priority-select"
              value={form.priority}
              onChange={(e) =>
                setForm({
                  ...form,
                  priority: e.target.value
                })
              }
            >
              <option value="Low">
                Low
              </option>

              <option value="Medium">
                Medium
              </option>

              <option value="High">
                High
              </option>
            </select>

            <span
              className="select-chevron"
              aria-hidden="true"
            >
              ▾
            </span>
          </div>

          <div
            className="auth-error-slot ticket-error-slot"
            aria-live="polite"
          >
            {error && (
              <div
                className="error"
                role="alert"
              >
                {error}
              </div>
            )}
          </div>

          <div className="ticket-form-actions">
            <motion.button
              className="primary-button ticket-submit"
              type="submit"
              whileHover={
                shouldReduceMotion
                  ? {}
                  : {
                      scale: 1.02,
                      y: -2
                    }
              }
              whileTap={
                shouldReduceMotion
                  ? {}
                  : {
                      scale: 0.97,
                      y: 0
                    }
              }
              transition={{
                duration: 0.18,
                ease: "easeOut"
              }}
              disabled={loading}
            >
              {loading
                ? "Creating..."
                : "Create Ticket"}
            </motion.button>
          </div>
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
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : {
                          opacity: 0,
                          y: 10
                        }
                  }
                  animate={{
                    opacity: 1,
                    y: 0
                  }}
                  exit={
                    shouldReduceMotion
                      ? {
                          opacity: 0
                        }
                      : {
                          opacity: 0,
                          y: -10
                        }
                  }
                  transition={{
                    duration: 0.3,
                    ease: "easeOut"
                  }}
                >
                  No tickets yet.
                </motion.div>
              ) : (
                tickets.map(
                  (ticket, index) => (
                    <motion.div
                      key={ticket._id}
                      initial={
                        shouldReduceMotion
                          ? {
                              opacity: 1
                            }
                          : {
                              opacity: 0,
                              y: 12
                            }
                      }
                      animate={{
                        opacity: 1,
                        y: 0
                      }}
                      transition={{
                        duration: 0.4,
                        delay: Math.min(
                          index * 0.05,
                          0.3
                        ),
                        ease: "easeOut"
                      }}
                    >
                      <TicketCard
                        ticket={ticket}
                      />
                    </motion.div>
                  )
                )
              )}
            </AnimatePresence>
          </div>
        </section>
      </section>
    </main>
  );
}
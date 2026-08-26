import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import TicketCard from "../components/TicketCard";

const API = "http://localhost:5000/api";

export default function CustomerDashboard({ session, logout }) {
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
        initial={{
          opacity: 0,
          y: 16
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.4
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
          className="glass panel"
          onSubmit={createTicket}
          initial={{
            opacity: 0,
            y: 16
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.4,
            delay: 0.05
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
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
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
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  No tickets yet.
                </motion.div>
              ) : (
                tickets.map((ticket) => (
                  <TicketCard
                    key={ticket._id}
                    ticket={ticket}
                  />
                ))
              )}
            </AnimatePresence>
          </div>
        </section>
      </section>
    </main>
  );
}
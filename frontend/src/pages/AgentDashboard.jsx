import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import TicketCard from "../components/TicketCard";
import StatusWorkflow from "../components/StatusWorkflow";

const API = "http://localhost:5000/api";

export default function AgentDashboard({ session, logout }) {
  const [tickets, setTickets] = useState([]);
  const [error, setError] = useState("");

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
          body: JSON.stringify({ status })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Status update failed"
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
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <span className="eyebrow">
          AGENT WORKSPACE
        </span>

        <h2>Ticket triage</h2>

        <p className="muted">
          Review all tickets and move them through
          the required workflow.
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
              >
                <StatusWorkflow
                  status={ticket.status}
                />

                <div className="triage-actions">
                  {ticket.status === "Open" && (
                    <motion.button
                      className="action-button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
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

                  {ticket.status === "In Progress" && (
                    <motion.button
                      className="action-button success"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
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

                  {ticket.status === "Resolved" && (
                    <span className="resolved-label">
                      Resolved
                    </span>
                  )}
                </div>
              </TicketCard>
            ))
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}
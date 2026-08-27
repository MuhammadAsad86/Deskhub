import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import TicketCard from "../components/TicketCard";
import StatusWorkflow from "../components/StatusWorkflow";

const API = import.meta.env.VITE_API_URL;

export default function AgentDashboard({ session, logout }) {
  const [tickets, setTickets] = useState([]);
  const [error, setError] = useState("");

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
      <div className="ambient ambient-one" />

      <header className="glass topbar">
        <div>
          <strong>DeskHub</strong>

          <span className="top-role">
            Agent
          </span>
        </div>

        <motion.button
          className="ghost-button"
          whileHover={shouldReduceMotion ? {} : { y: -1 }}
          whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          onClick={logout}
        >
          Sign Out
        </motion.button>
      </header>

      <motion.section
        className="dashboard-heading"
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.5,
          ease: "easeOut"
        }}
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
        <div className="error" role="alert" style={{ maxWidth: "1120px", margin: "0 auto 16px" }}>
          {error}
        </div>
      )}

      <section className="ticket-list">
        <AnimatePresence>
          {tickets.length === 0 ? (
            <motion.div
              className="glass empty-state"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              No tickets yet.
            </motion.div>
          ) : (
            tickets.map((ticket, index) => (
              <motion.div
                key={ticket._id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(index * 0.05, 0.3),
                  ease: "easeOut"
                }}
              >
                <TicketCard
                  ticket={ticket}
                >
                  <StatusWorkflow
                    status={ticket.status}
                  />

                  <div className="triage-actions">
                    {ticket.status === "Open" && (
                      <motion.button
                        className="action-button"
                        whileHover={shouldReduceMotion ? {} : { y: -1 }}
                        whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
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
                        whileHover={shouldReduceMotion ? {} : { y: -1 }}
                        whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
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
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}
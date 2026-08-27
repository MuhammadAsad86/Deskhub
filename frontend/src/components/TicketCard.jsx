import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export default function TicketCard({ ticket, children }) {
  const shouldReduceMotion = useReducedMotion();

  const statusClass = ticket.status
    ? ticket.status.replaceAll(" ", "-").toLowerCase()
    : "";

  return (
    <motion.article
      className="glass ticket-card"
      layout
      initial={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 0, y: 12, scale: 0.99 }
      }
      animate={{
        opacity: 1,
        y: 0,
        scale: 1
      }}
      exit={
        shouldReduceMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.96, y: -8 }
      }
      whileHover={
        shouldReduceMotion
          ? {}
          : { y: -2, transition: { duration: 0.2, ease: "easeOut" } }
      }
      transition={{
        duration: 0.3,
        ease: "easeOut"
      }}
    >
      <div className="ticket-top">
        <div>
          <h3>{ticket.title}</h3>

          <p>{ticket.description}</p>
        </div>

        <span className={`status ${statusClass}`}>
          {ticket.status}
        </span>
      </div>

      <div className="ticket-meta">
        <span>
          Priority: {ticket.priority}
        </span>

        {ticket.customerId?.email && (
          <span>
            Customer: {ticket.customerId.email}
          </span>
        )}
      </div>

      {children}
    </motion.article>
  );
}
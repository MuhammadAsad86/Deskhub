import React from "react";
import { motion } from "framer-motion";

export default function TicketCard({ ticket, children }) {
  return (
    <motion.article
      className="glass ticket-card"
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
          <h3>{ticket.title}</h3>

          <p>{ticket.description}</p>
        </div>

        <span
          className={`status ${ticket.status
            .replaceAll(" ", "-")
            .toLowerCase()}`}
        >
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
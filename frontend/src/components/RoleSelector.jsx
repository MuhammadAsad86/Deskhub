import React from "react";
import { motion } from "framer-motion";

export default function RoleSelector({ role, onChange }) {
  return (
    <div className="role-grid">
      {["Customer", "Agent"].map((item) => (
        <motion.button
          key={item}
          type="button"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className={
            role === item
              ? "role-card selected"
              : "role-card"
          }
          onClick={() => onChange(item)}
        >
          <strong>{item}</strong>

          <span>
            {item === "Customer"
              ? "Create and view your tickets"
              : "View and triage all tickets"}
          </span>
        </motion.button>
      ))}
    </div>
  );
}
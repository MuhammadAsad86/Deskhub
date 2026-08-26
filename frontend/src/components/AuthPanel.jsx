import React from "react";
import { motion } from "framer-motion";

export default function AuthPanel({ signup, onSwitch }) {
  return (
    <div className="auth-panel">
      <div className="auth-panel-content">
        <div className="panel-logo">D</div>

        {signup ? (
          <>
            <h2>Already with us?</h2>

            <p>
              Sign in to continue to your DeskHub
              workspace.
            </p>

            <motion.button
              type="button"
              className="panel-button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSwitch(false)}
            >
              Sign In
            </motion.button>
          </>
        ) : (
          <>
            <h2>New to DeskHub?</h2>

            <p>
              Create your account and choose whether
              you are a Customer or Agent.
            </p>

            <motion.button
              type="button"
              className="panel-button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSwitch(true)}
            >
              Create Account
            </motion.button>
          </>
        )}
      </div>
    </div>
  );
}
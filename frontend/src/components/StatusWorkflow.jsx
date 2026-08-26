import React from "react";

export default function StatusWorkflow({ status }) {
  return (
    <div className="workflow">
      <div
        className={
          status === "Open" ||
          status === "In Progress" ||
          status === "Resolved"
            ? "step done"
            : "step"
        }
      >
        Open
      </div>

      <div
        className={
          status === "In Progress" ||
          status === "Resolved"
            ? "step done"
            : "step"
        }
      >
        In Progress
      </div>

      <div
        className={
          status === "Resolved"
            ? "step done"
            : "step"
        }
      >
        Resolved
      </div>
    </div>
  );
}
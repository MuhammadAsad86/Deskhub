export const users = [];
export const tickets = [];

export const ALLOWED_ROLES = ["Customer", "Agent"];
export const ALLOWED_PRIORITIES = ["Low", "Medium", "High"];

export const VALID_STATUS_TRANSITIONS = {
  "Open": ["In Progress"],
  "In Progress": ["Resolved"],
  "Resolved": []
};

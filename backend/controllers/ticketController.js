import Ticket from "../models/Ticket.js";

const VALID_STATUS_TRANSITIONS = {
  Open: ["In Progress"],
  "In Progress": ["Resolved"],
  Resolved: []
};

export async function createTicket(req, res) {
  try {
    const { title, description, priority } = req.body;

    if (!title || !description || !priority) {
      return res.status(400).json({
        message: "Title, description, and priority are required"
      });
    }

    if (!["Low", "Medium", "High"].includes(priority)) {
      return res.status(400).json({
        message: "Priority must be Low, Medium, or High"
      });
    }

    const ticket = await Ticket.create({
      title: String(title).trim(),
      description: String(description).trim(),
      priority,
      status: "Open",
      customerId: req.user.id
    });

    res.status(201).json(ticket);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
}

export async function getTickets(req, res) {
  try {
    if (req.user.role === "Customer") {
      const tickets = await Ticket.find({
        customerId: req.user.id
      }).sort({ createdAt: -1 });

      return res.json(tickets);
    }

    if (req.user.role === "Agent") {
      const tickets = await Ticket.find()
        .populate("customerId", "email role")
        .sort({ createdAt: -1 });

      return res.json(tickets);
    }

    return res.status(403).json({ message: "Forbidden" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
}

export async function updateTicketStatus(req, res) {
  try {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket not found"
      });
    }

    const nextStatus = req.body.status;
    const allowed = VALID_STATUS_TRANSITIONS[ticket.status] || [];

    if (!allowed.includes(nextStatus)) {
      return res.status(400).json({
        message:
          "Invalid status transition. Allowed flow: Open -> In Progress -> Resolved."
      });
    }

    ticket.status = nextStatus;
    await ticket.save();

    res.json(ticket);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
}

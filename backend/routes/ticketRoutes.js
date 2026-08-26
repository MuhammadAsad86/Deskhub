import { Router } from "express";
import { authenticateToken, authorizeRole } from "../middleware/auth.js";
import {
  createTicket,
  getTickets,
  updateTicketStatus
} from "../controllers/ticketController.js";

const router = Router();

router.use(authenticateToken);

router.get("/", getTickets);
router.post("/", authorizeRole("Customer"), createTicket);
router.patch("/:id/status", authorizeRole("Agent"), updateTicketStatus);

export default router;

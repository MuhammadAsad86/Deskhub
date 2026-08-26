import "dotenv/config";
import dns from "node:dns";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import ticketRoutes from "./routes/ticketRoutes.js";

// MongoDB Atlas DNS resolution
dns.setServers([
  "1.1.1.1",
  "1.0.0.1"
]);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/tickets", ticketRoutes);

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(
        `DeskHub backend running on http://localhost:${PORT}`
      );
    });
  })
  .catch((error) => {
    console.error(
      "MongoDB connection failed:",
      error.message
    );
    process.exit(1);
  });
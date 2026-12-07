import express from "express";
import cors from "cors";
import jobsRoutes from "./routes/jobsRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import { authenticate } from "./middleware/authMiddleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/jobs", jobsRoutes);

app.use("/api/auth", authRoutes);

app.listen(8000, () => {
  console.log("Server running");
});

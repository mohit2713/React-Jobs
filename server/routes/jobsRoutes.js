import express from "express";
import { authenticate, authorizeRole } from "../middleware/authMiddleware.js";
import {
  createJob,
  deleteJob,
  getJob,
  getJobs,
  updateJob,
} from "../controllers/jobController.js";

const router = express.Router();

router.get("/", getJobs);
router.get("/:id", getJob);
router.post("/", authenticate, authorizeRole("EMPLOYER"), createJob);
router.put("/:id", authenticate, authorizeRole("EMPLOYER"), updateJob);
router.delete("/:id", deleteJob);

export default router;

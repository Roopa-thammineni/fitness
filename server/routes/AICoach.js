import express from "express";
import { getAISuggestions } from "../controllers/AICoach.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

router.post("/suggest", verifyToken, getAISuggestions);

export default router;

import { Router } from "express";
import { handleAnalyze } from "../controllers/stats.controller.js";

const router = Router();

router.post("/analyze", handleAnalyze);

export default router;

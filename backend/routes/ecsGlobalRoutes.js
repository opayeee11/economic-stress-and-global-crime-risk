import express from "express";
import { ECSGlobal, ECSGlobalResult } from "../controllers/ecsGlobalController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();


router.post("/calculate-ecs-global",authMiddleware,ECSGlobal);
router.get("/result-ecs-global",authMiddleware,ECSGlobalResult);

export default router;
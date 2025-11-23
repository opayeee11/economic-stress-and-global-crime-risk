import express from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { ECS, ECSResult } from "../controllers/ecsIndividualController.js";

const router = express.Router();


router.post("/calculate-ecs",authMiddleware,ECS);
router.get("/result-ecs",authMiddleware,ECSResult);

export default router;
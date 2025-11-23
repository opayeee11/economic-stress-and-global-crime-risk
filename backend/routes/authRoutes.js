import express from 'express'
import { login, signup, userInfo } from '../controllers/authController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post("/register",signup);
router.post("/login",login);
router.get("/info",authMiddleware,userInfo);

export default router;
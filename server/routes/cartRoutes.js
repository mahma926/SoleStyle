import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { cartInfo } from "../controllers/cartController.js";
const router = express.Router();
router.get("/", protect, cartInfo);
export default router;

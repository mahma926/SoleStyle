import express from "express";
import { createOrder, myOrders, allOrders, updateOrderStatus } from "../controllers/orderController.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();
router.post("/", protect, createOrder);
router.get("/my-orders", protect, myOrders);
router.get("/", protect, adminOnly, allOrders);
router.put("/:id/status", protect, adminOnly, updateOrderStatus);
export default router;

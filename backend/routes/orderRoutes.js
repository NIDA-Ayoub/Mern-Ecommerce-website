import express from "express";
import {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
} from "../controllers/orderController.js";

import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, createOrder);

// ✅ Admin ke liye sab orders
router.get("/all", protect, getAllOrders);

// ✅ Logged-in user ke orders
router.get("/", protect, getMyOrders);

// ✅ Single order
router.get("/:id", protect, getOrderById);

router.put("/:id", protect, updateOrderStatus);

router.delete("/:id", protect, deleteOrder);

export default router;
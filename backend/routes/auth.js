import express from "express";
import {
  loginUser,
  registerUser,
  userData,
  getAllUsers,
  getUserById,
  deleteUser,
  updateUserRole,
} from "../controllers/userController.js";

import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/profile", protect, userData);

router.get("/", protect, getAllUsers);

router.get("/:id", protect, getUserById);

router.put("/:id", protect, updateUserRole);

router.delete("/:id", protect, deleteUser);

export default router;
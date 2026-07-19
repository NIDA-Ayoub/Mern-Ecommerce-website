import express from "express";
import {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";

import upload from "../uploads/upload.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post(
  "/",
  protect,
  upload.single("image"),
  createCategory
);

router.get("/", getAllCategories);

router.get("/:id", getCategoryById);

router.put(
  "/:id",
  protect,
  upload.single("image"),
  updateCategory
);

router.delete("/:id", protect, deleteCategory);

export default router;
import express from 'express'
import upload from "../uploads/upload.js";
import { protect } from "../middleware/auth.js";
import { createProduct, deleteProduct, getAllProducts, getProductById, updateProduct, getProductsByCategory, } from '../controllers/productController.js';
const router = express.Router();

router.post(
  "/",
  protect,
  upload.single("image"),
  createProduct
);

router.get("/", getAllProducts);

// ✅ Category route pehle
router.get("/category/:id", getProductsByCategory);

// ✅ Generic id route baad me
router.get("/:id", getProductById);

router.put(
  "/:id",
  protect,
  upload.single("image"),
  updateProduct
);

router.delete("/:id", deleteProduct);

export default router;
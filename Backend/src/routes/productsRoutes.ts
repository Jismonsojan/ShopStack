import { Router } from "express";
import * as productController from "../controllers/productController";
import { requireAuth } from "@clerk/express";

const router = Router();

// POST /api/products - Get all Products
router.get("/", productController.getAllProducts);

// GET /api/products/my - Get current user's products
router.get("/my", requireAuth(), productController.getMyProducts);

// GET /api/products/:id - Get single product by ID
router.get("/:id", productController.getProductById);

// POST /api/products - Create new product
router.post("/", requireAuth(), productController.createProduct);

// PUT /api/products/:id - Update product
router.put("/:id", requireAuth(), productController.updateProduct);

// DELETE /api/products/my - Delete Product
router.delete("/:id", requireAuth(), productController.deleteProduct);

export default router; 
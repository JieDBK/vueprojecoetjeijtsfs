import express from "express";
import { createProduct, getAllProduct, getProduct, updateProduct } from "../../controllers/api/product.controller.js";
import { authenticateToken, requireAdmin } from "../../middleware/auth.middleware.js";

const router = express.Router();

router.use(authenticateToken);

router.get("/", getAllProduct);
router.get("/:id", getProduct);

router.post("/", authenticateToken, requireAdmin, createProduct);

router.put("/", authenticateToken, requireAdmin, updateProduct)
export default router;
import { Router } from "express";
import { requireAuth } from "@clerk/express";
import * as commentController from "../controllers/commentController";

const router = Router();

// POST /api/comments/:productId - Add comment to product
router.post("/:productId", requireAuth(), commentController.createComment);

// DELETE /api/comments/:productId - Delete comment to product
router.delete("/:commentId", requireAuth(), commentController.deleteComment);

export default router;
import type { Request, Response } from "express";
import * as queries from '../database/queries';
import { getAuth } from "@clerk/express";

//Create Product
export const createComment = async (req: Request<{productId:string}>, res:Response) => {
    try {
        const { userId } = getAuth(req);
        if(!userId) return res.status(401).json({ error: "Unauthorized"});

        const { productId } = req.params;
        const { content } = req.body;
        
        if(!content){
            return res.status(400).json({ error: "Comment Content are required"});
        }

        const product = await queries.getProductById(productId);
        if(!product) return res.status(400).json({ error: "Product not Found"})

        const comment = await queries.createComment({
            content,
            userId,
            productId
        });

        res.status(201).json(comment);

    } catch (error) {
        console.error("Error creating Comments:",error);
        res.status(500).json({error: "Failed to create comment"});
    }
}


// Delete Comment
export const deleteComment = async (
    req: Request<{ commentId: string }>,
    res: Response
) => {
    try {
        const { userId } = getAuth(req);

        if (!userId) {
            return res.status(401).json({
                error: "Unauthorized",
            });
        }

        const { commentId } = req.params;

        // Find the comment
        const comment = await queries.getCommentById(commentId);

        if (!comment) {
            return res.status(404).json({
                error: "Comment not found",
            });
        }

        // Check whether the comment belongs to the current user
        if (comment.userId !== userId) {
            return res.status(403).json({
                error: "You can only delete your own comments",
            });
        }

        // Delete the comment
        await queries.deleteComment(commentId);

        return res.status(200).json({
            message: "Comment deleted successfully",
        });

    } catch (error) {
        console.error("Error deleting comment:", error);

        return res.status(500).json({
            error: "Failed to delete comment",
        });
    }
};
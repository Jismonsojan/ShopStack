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

//Delete Product 
export const deleteComment = async (req: Request<{ id:string }>, res:Response) => {
 try {
        const { userId } = getAuth(req);
        if(!userId) return res.status(401).json({ error: "Unauthorized"});

        const { id } = req.params;
        
        const comment = await queries.getCommentById(id);

        if(!comment){
            return res.status(404).json({
                error: "Comment not found"
            });
        }

        // Check if comment belongs to current user
        if (comment.userId !== userId) {
            return res.status(403).json({
                error: "You can only delete your own comments",
            });
        }

        await queries.deleteComment(id);

        res.status(200).json({ message: "Product deleted successfully"});

        
    } catch (error) {
        console.error("Error Delete Product:",error);
        res.status(500).json({error: "Failed to Delete product"});
    }
}
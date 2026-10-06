import type { Request, Response } from "express";
import * as queries from '../database/queries';
import { getAuth } from "@clerk/express";

//Get All Products
export const getAllProducts = async (req: Request, res: Response) => {
    try {
        const products = await queries.getAllProducts();
        res.status(200).json(products);
    } catch (error) {
        console.error("Error getting products:", error);
        res.status(500).json({error: "Failed to get products"});
    }
}

//Get products by current user
export const getMyProducts = async (req: Request, res: Response) => {
    try {
        const { userId } = getAuth(req);
        if(!userId) return res.status(401).json({ error: "Unauthorized"});

        const products = await queries.getProductsByUserId(userId);
        res.status(200).json(products);
    } catch (error) {
        console.error("Error getting User Product:", error);
        res.status(500).json({ error:"Failed to get User product"})
    }
}

// Get Single Product by ID
export const getProductById = async (req: Request<{ id: string }>, res: Response) => {
    try {
        const { id } = req.params;
        const product = await queries.getProductById(id);

        if(!product) return res.status(404).json({ 
            Error: "Product not found"
        });

        res.status(200).json(product);
        
    } catch (error) {
        console.error("Error getting product:", error);
        res.status(500).json({ error:"Failed to get product"})
    }
}

//Create Product
export const createProduct = async (req: Request, res:Response) => {
    try {
        const { userId } = getAuth(req);
        if(!userId) return res.status(401).json({ error: "Unauthorized"});

        const { title, description, imageUrl } = req.body;
        
        if(!title || !description || !imageUrl){
            return res.status(400).json({ error: "Title, Description, ImageURL are required"});
        }

        const product = await queries.createProduct({
            title,
            description,
            imageUrl,
            userId
        });

        res.status(201).json(product);

    } catch (error) {
        console.error("Error creating Product:",error);
        res.status(500).json({error: "Failed to create product"});
    }
}

//Update Product 
export const updateProduct = async (req: Request<{ id: string }>, res: Response) => {
    try {
        const { userId } = getAuth(req);
        if(!userId) return res.status(401).json({ error: "Unauthorized"});

        const { id } = req.params;
        const { title, description, imageUrl} = req.body;

        //check if product exists and belong to user
        const existingProduct = await queries.getProductById(id);
        if(!existingProduct){
            res.status(404).json({error: "Products not found"});
            return;
        }

        if(existingProduct.userId !== userId){
            res.status(403).json({error: "You can only update your own products"});
            return;
        }

        const product = await queries.updateProduct(id, {
            title,
            description,
            imageUrl
        });

        res.status(200).json(product);

    } catch (error) {
        console.error("Error Updating Product:",error);
        res.status(500).json({error: "Failed to Update product"});
    }
}

//Delete Product 
export const deleteProduct = async (req: Request<{ id:string}>, res:Response) => {
    try {
        const { userId } = getAuth(req);
        if(!userId) return res.status(401).json({ error: "Unauthorized"});

        const { id } = req.params;

        //check if product exists and belong to user
        const existingProduct = await queries.getProductById(id);
        if(!existingProduct){
            res.status(404).json({error: "Products not found"});
            return;
        }

        if(existingProduct.userId !== userId){
            res.status(403).json({error: "You can only delete your own products"});
            return;
        }

        const product = await queries.deleteProduct(id);

        res.status(200).json({ message: "Product deleted successfully"});

        
    } catch (error) {
        console.error("Error Delete Product:",error);
        res.status(500).json({error: "Failed to Delete product"});
    }
}

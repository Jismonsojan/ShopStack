import express from "express";
import cors from "cors";
import path from "path";

import { ENV } from "./config/env";
import { clerkMiddleware } from '@clerk/express';

import userRoutes from "./routes/userRoutes";
import productRoutes from "./routes/productsRoutes";
import commentRoutes from "./routes/commentRoutes";

const app = express();

// =========================
// Middleware
// =========================
app.use(cors({ origin:ENV.FRONTEND_URL, credentials: true}));
console.log("CORS origin:", ENV.FRONTEND_URL);
app.use(clerkMiddleware());  // - auth obj will be attached to the req
app.use(express.json()); // - parse json req body
app.use(express.urlencoded({extended:true})) //- parse from the data

// =========================
// Routes
// =========================

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to ShopStack API",
        endpoints: {
            users: "/api/users",
            products: "/api/products",
            comments: "/api/comments",
        },
    });
});

app.use("/api/users",userRoutes);
app.use("/api/products",productRoutes);
app.use("/api/comments",commentRoutes);


if(ENV.NODE_ENV === "production"){
    const __dirname = path.resolve();

    //serve static files from frontend/dist
    app.use(express.static(path.join(__dirname, "../frontend/dist")));

    //handle SPA routing - send all non-API routes to index.html - react app
    app.get("/{*any}", (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
    })
}

// =========================
// Server
// =========================

const PORT = ENV.PORT || 3000;

const startServer = async (): Promise<void> => {
    try {
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch (error: unknown) {
        if (error instanceof Error) {
            console.error("Failed to start server:", error.message);
        } else {
            console.error("Failed to start server:", error);
        }

        process.exit(1);
    }
};

startServer();


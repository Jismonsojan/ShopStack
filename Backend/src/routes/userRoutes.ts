import { Router } from "express";
import { synUser } from "../controllers/userController";
import { requireAuth } from "@clerk/express";

const router = Router();

// /api/users/sync - POST => sync the clerk user to DB (Protected Route)
router.post("/sync",requireAuth() ,synUser);


export default router;

  
import { Router } from "express";
import { profile } from "./user.servis.js";
const router = Router();
router.get("/profile", profile);

export default router;

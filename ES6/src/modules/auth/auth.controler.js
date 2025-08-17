import { Router } from "express";
// import { login, siginup } from "./auth.seves.js";
import* as authservice from "./auth.seves.js";
const router = Router();

router.post("/login", authservice.login) 
router.post("/siginup", authservice.siginup) 

export default router;
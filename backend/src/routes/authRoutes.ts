import { Router } from "express";
import * as AuthController from "../controllers/authController";

const router = Router();

router.get("/login", await AuthController.login);
router.post("/register", await AuthController.register);

export default router;

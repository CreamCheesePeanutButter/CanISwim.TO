import { Router } from "express";
import * as AuthController from "../controllers/authController";

const router = Router();

router.post("/login", await AuthController.login);
router.post("/register", await AuthController.register);

export default router;

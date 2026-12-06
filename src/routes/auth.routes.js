import {Router} from "express";
import * as authController from "../controller/auth.controller.js";

const authRouter = Router();

authRouter.post("/register",authController.registerUser);
authRouter.get("/me", authController.getMe);
authRouter.post("/login", authController.loginUser);

export default authRouter;
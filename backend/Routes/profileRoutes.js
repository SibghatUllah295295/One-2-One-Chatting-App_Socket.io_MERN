import { Router } from "express";

import { updateProfile } from "../controllers/profileController.js";
import { verifyToken } from "../controllers/authController.js";

const profileRouter = Router();

profileRouter.patch('/updateProfile', verifyToken, updateProfile);

export default profileRouter;
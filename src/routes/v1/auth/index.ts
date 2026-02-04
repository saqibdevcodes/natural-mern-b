import { Router } from "express";
import {
  register,
  login,
  getProfile,
  changePassword,
} from "../../../controller/auth/index.ts";

const router = Router();

// sign up
router.post("/register", register);
// sign in
router.post("/login", login);
// getprofile
router.get("/profile", getProfile);
// change password
router.post("/change-password", changePassword);

export default router;

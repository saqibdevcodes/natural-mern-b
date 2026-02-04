import { Router } from "express";
//import auth routes here
import auth from "./auth/index.ts";

const router = Router();

router.get("/", (req, res) => {
  res.send("Hello, World! v1");
});

// Users
router.use("/auth", auth);

export default router;

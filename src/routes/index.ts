import { Router } from "express";
import v1 from "./v1/index.ts";

const router = Router();

router.use("/v1", v1); //version 1 api routes

export default router;

import express from "express";
import { addKnowledge } from "./controllers/instituteController.js";

const router = express.Router();

router.post("/add", addKnowledge);

export default router;

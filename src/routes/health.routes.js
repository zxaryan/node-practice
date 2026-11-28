import express from "express";
import { healthController } from "../controller/health.controller.js";

const healthRouter = express.Router();
export default healthRouter;

healthRouter.get('/', healthController);
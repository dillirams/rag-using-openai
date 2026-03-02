import { Router } from "express"
import { getRequest } from "../controller/askController.js";
export const appRouter=Router();

appRouter.post('/response',getRequest)
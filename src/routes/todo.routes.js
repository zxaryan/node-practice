import express from "express";
import { todoController } from "../controller/todo.controller.js";

const todoRouter = express.Router();
export default todoRouter;

todoRouter.get('/', todoController);
todoRouter.get('/:id', todoController);
todoRouter.post('/', todoController);
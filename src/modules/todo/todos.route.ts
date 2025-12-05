import express from "express";
import { todosController } from "./todos.controller";

const router = express.Router();

router.post("/", todosController.createTodosUser);
router.get("/", todosController.getTodosUser);
router.get("/:id", todosController.getSpeacifiqTodosUser);
router.put("/:id", todosController.updateTodosUser);
router.delete("/:id", todosController.deleteTodoUser);

export const todosRouter = router;

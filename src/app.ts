import express, { NextFunction, Request, Response } from "express";
import config from "./config";
import { initDB } from "./config/db";
import logger from "./middleware/logger";
import { userRoutes } from "./modules/users/users.route";
import { todosRouter } from "./modules/todo/todos.route";
import { authRouter } from "./modules/auth/auth.route";

const app = express();

app.use(express.json());

initDB();

app.get("/", logger, (req: Request, res: Response) => {
  res.send("Hello World!");
});

app.use("/users", userRoutes); //<--- Users Crud Operations...--->

app.use("/todos", todosRouter); //<---- TODOS USERS... ---->

app.use("/auth", authRouter); //<---- Authentication ---->

// Todos: <<---- Not Found Route ---->>

app.use((req, res) => {
  res.status(404).json({
    status: false,
    message: `${req.path} is not a valid address`,
  });
});

export default app;

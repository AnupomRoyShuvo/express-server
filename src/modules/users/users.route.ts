import express, { Request, Response } from "express";
import { usersController } from "./users.controller";
import auth from "../../middleware/auth";

const router = express.Router();

router.post("/", usersController.createUsers);

router.get("/", auth(), usersController.getUsers);

router.get("/:id", usersController.getSpecificUser);

router.put("/:id", usersController.updateUser);

router.delete("/:id", usersController.deleteUser);

export const userRoutes = router;

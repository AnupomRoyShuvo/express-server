import { Request, Response } from "express";
import { todosServices } from "./todos.service";

const createTodosUser = async (req: Request, res: Response) => {
  try {
    const result = await todosServices.createTodosUserServices(req.body);
    res.status(200).json({
      success: true,
      message: "Todos Created Successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getTodosUser = async (req: Request, res: Response) => {
  try {
    const result = await todosServices.getTodosUserServices();
    res.status(200).json({
      success: true,
      message: "Todos Retrieved Successfully",
      data: result.rows,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
      datails: err,
    });
  }
};

const getSpeacifiqTodosUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const result = await todosServices.getSpeacifiqTodosUserServices(id!);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Todo not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to fetch todo" });
  }
};

const updateTodosUser = async (req: Request, res: Response) => {
  try {
    const result = await todosServices.updateTodosUserServices(
      req.body,
      req.params.id as string
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Todo not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to update todo" });
  }
};

const deleteTodoUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const result = await todosServices.deleteTodosUserServices(id!);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Todo not found" });
    }

    res.json({ success: true, message: "Todo deleted", data: null });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to delete todo" });
  }
};

export const todosController = {
  createTodosUser,
  getTodosUser,
  updateTodosUser,
  getSpeacifiqTodosUser,
  deleteTodoUser,
};

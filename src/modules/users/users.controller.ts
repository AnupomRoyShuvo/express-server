import { Request, Response } from "express";
import { userServices } from "./users.service";

const createUsers = async (req: Request, res: Response) => {
  try {
    const result = await userServices.createUserService(req.body);
    const user = result.rows[0];
    delete user.password;
    res.status(201).json({
      success: true,
      message: "Data Inserted Successfully",
      data: user,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getUsers = async (req: Request, res: Response) => {
  try {
    const result = await userServices.getUserService();
    res.status(200).json({
      success: true,
      message: "Users Retrived Successfully",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getSpecificUser = async (req: Request, res: Response) => {
  const id = req.params.id;
  try {
    const result = await userServices.getSpecificUserService(id as string);

    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "User Not Found",
      });
    } else {
      res.status(200).json({
        success: true,
        message: "User Fetched Successfully...",
        data: result.rows[0],
      });
    }
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateUser = async (req: Request, res: Response) => {
  const { name, email } = req.body;
  const { id } = req.params;
  try {
    const result = await userServices.updateUserService(
      name,
      email,
      id as string
    );

    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "User Not Found",
      });
    } else {
      res.status(200).json({
        success: true,
        message: "User Updated Successfully...",
        data: result.rows[0],
      });
    }
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const result = await userServices.deleteUserServices(id!);
    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "User Not Found",
      });
    } else {
      res.status(200).json({
        success: true,
        message: "User Deleted Successfully...",
        deletedID: req.params.id,
      });
    }
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const usersController = {
  createUsers,
  getUsers,
  getSpecificUser,
  updateUser,
  deleteUser,
};

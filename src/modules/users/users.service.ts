import { pool } from "../../config/db";
import bcrypt from "bcryptjs";

const createUserService = async (payLoad: Record<string, unknown>) => {
  const { name, email, password, role } = payLoad;
  const hashedPass = await bcrypt.hash(password as string, 10);
  const result = await pool.query(
    `INSERT INTO users(name,email,password,role) VALUES($1,$2,$3,$4) RETURNING*`,
    [name, email, hashedPass, role]
  );
  return result;
};

const getUserService = async () => {
  const result = await pool.query(`SELECT * FROM users`);
  return result;
};

const getSpecificUserService = async (id: string) => {
  const result = await pool.query(`SELECT * FROM users WHERE id = $1`, [id]);
  return result;
};

const updateUserService = async (name: string, email: symbol, id: string) => {
  const result = await pool.query(
    `UPDATE users SET name=$1,email=$2 WHERE id=$3 RETURNING *`,
    [name, email, id]
  );
  return result;
};

const deleteUserServices = async (id: string) => {
  const result = await pool.query(`DELETE FROM users WHERE id = $1`, [id]);
  return result;
};

export const userServices = {
  createUserService,
  getUserService,
  getSpecificUserService,
  updateUserService,
  deleteUserServices,
};

import { pool } from "../../config/db";

const createTodosUserServices = async (payLoad: Record<string, unknown>) => {
  const { user_id, title } = payLoad;
  const result = await pool.query(
    `INSERT INTO todos(user_id,title) VALUES ($1,$2) RETURNING *`,
    [user_id, title]
  );
  return result;
};

const getTodosUserServices = async () => {
  const result = await pool.query(`SELECT * FROM todos`);
  return result;
};

const getSpeacifiqTodosUserServices = async (id: string) => {
  const result = await pool.query("SELECT * FROM todos WHERE id = $1", [id]);
  return result;
};

const updateTodosUserServices = async (
  playload: Record<string, unknown>,
  id: string
) => {
  const { title, completed } = playload;
  const result = await pool.query(
    "UPDATE todos SET title=$1, completed=$2 WHERE id=$3 RETURNING *",
    [title, completed, id]
  );
  return result;
};

const deleteTodosUserServices = async (id: string) => {
  const result = await pool.query("DELETE FROM todos WHERE id=$1 RETURNING *", [
    id,
  ]);
  return result;
};

export const todosServices = {
  createTodosUserServices,
  getTodosUserServices,
  updateTodosUserServices,
  getSpeacifiqTodosUserServices,
  deleteTodosUserServices,
};

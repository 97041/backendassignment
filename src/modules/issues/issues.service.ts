import { pool } from "../../db";

const createIssuesintoDB = async (payload: any) => {
  const { title, description, type, reporter_id } = payload;

  const result = await pool.query(
    `
    INSERT INTO issues(title, description, type, reporter_id)
    VALUES($1, $2, $3, $4)
    RETURNING *
    `,
    [title, description, type, reporter_id]
  );

  return result.rows[0];
};


// const getissuesfromdb = async (
//   sortBy?: string,
//   sortOrder?: string
// ) => {
//   let query = `SELECT * FROM issues`;

//   const order =
//     sortOrder?.toLowerCase() === "asc" ? "ASC" : "DESC";

//   const allowedColumns = ["created_at"];

//   if (sortBy && allowedColumns.includes(sortBy)) {
//     query += ` ORDER BY ${sortBy} ${order}`;
//   }

//   console.log("FINAL QUERY:", query); // 👈 debug

//   return await pool.query(query);
// };

const getissuesfromdb = async (
  sortBy?: string,
  sortOrder?: string
) => {
  const allowedColumns = ["created_at", "updated_at", "priority"];

  const column =
    sortBy && allowedColumns.includes(sortBy) ? sortBy : "created_at";

  const order = sortOrder?.toLowerCase() === "asc" ? "ASC" : "DESC";

  const query = `SELECT * FROM issues ORDER BY ${column} ${order}`;

  console.log("FINAL QUERY:", query); // 👈 output দেখো

  return await pool.query(query);
};

export const issuesService = {
  createIssuesintoDB,
  getissuesfromdb
};


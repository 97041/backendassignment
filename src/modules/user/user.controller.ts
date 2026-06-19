import type { Request, Response } from "express";
import { userService } from "./user.service";
import { pool } from "../../db";



const createUser = async (req:Request, res: Response) =>{
    try{


        const result = await userService.createUserIntoDB(req.body);


       res.status(201).json({
      success: true,
      message: "User Created successfully!",
      data: result.rows[0],
    });

    }
    catch(error:any){
        res.status(500).json({
            success: false,
            message: error.message,
            error: error,
        })
    }
}

// const getUser = async(req:Request, res: Response) =>{
//      try {
//     // const result = await pool.query(`
//     //   SELECT * FROM issues
//     // `);
//     const result = await userService.getAll

//     if (result.rows.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: "No issues found!",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: "Issues retrieved successfully",
//       data: result.rows,
//     });
//   } catch (error) {
//     console.error(error);

//     res.status(500).json({
//       success: false,
//       message: "Something went wrong!",
//       error: error instanceof Error ? error.message : error,
//     });
//   }
// }



export const userController = {
  createUser

};
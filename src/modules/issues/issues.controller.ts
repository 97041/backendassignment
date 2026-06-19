import type { Request, Response } from "express";
import { issuesService } from "./issues.service";

const createIssues = async (req: Request, res: Response) => {
  try {
    const { title, description, type } = req.body;

    if (!title || !description || !type) {
      res.status(400).json({
        success: false,
        message: "title, description, and type are required",
      });
      return;
    }

    const reporter_id = req.user?.id;
    const result = await issuesService.createIssuesintoDB({
      title,
      description,
      type,
      reporter_id,
    });

    res.status(201).json({
      success: true,
      message: "Issue created successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getIssues = async(req:Request, res: Response) =>{
     try {
   
    const result = await issuesService.getissuesfromdb();

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No issues found!",
      });
    }

    res.status(200).json({
      success: true,
      message: "Issues retrieved successfully",
      data: result.rows,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Something went wrong!",
      error: error instanceof Error ? error.message : error,
    });
  }
}

export const issuesController = {
  createIssues,
  getIssues
};
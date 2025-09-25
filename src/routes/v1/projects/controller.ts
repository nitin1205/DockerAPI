import { Request, Response, RequestHandler } from "express";

export const listProjects: RequestHandler = (req: Request, res: Response) => {
  res.status(200).json([]);
};

export const getProject: RequestHandler = (req: Request, res: Response) => {
  res.status(200).json({ id: 1, name: "Project 1" });
};

export const listProjectTasks: RequestHandler = (
  req: Request,
  res: Response
) => {
  res.status(200).json([]);
};

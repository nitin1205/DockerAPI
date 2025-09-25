import { Request, Response, RequestHandler } from "express";
import EntityNotFoundError from "../../../errors/EntityNotFoundError";

export const listTasks: RequestHandler = async (
  req: Request,
  res: Response
) => {
  res.status(200).json([]);
};

export const getTasks: RequestHandler = (req: Request, res: Response) => {
  throw new EntityNotFoundError({
    message: "Task not found",
    statusCode: 404,
    code: "ERR_NF",
  });
  res.status(200).json({ id: 1, name: "Task 1" });
};

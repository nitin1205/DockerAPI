import { repository } from "@/data/repositories";
import { Request, Response, RequestHandler } from "express";

export const listProjects: RequestHandler = async (
  req: Request,
  res: Response
) => {
  const projects = await repository.listProjects({}, req.auth?.payload.sub);
  res.status(200).json({ projects });
};

export const getProject: RequestHandler = async (
  req: Request,
  res: Response
) => {
  const project = await repository.getProject(
    req.params.id,
    req.auth?.payload.sub
  );
  res.status(200).json({ project });
};

export const listProjectTasks: RequestHandler = async (
  req: Request,
  res: Response
) => {
  const tasks = await repository.listTasks(
    {
      projectId: req.params.id,
    },
    req.auth?.payload.sub
  );
  res.status(200).json([]);
};

import { Request, Response, RequestHandler } from "express";

import prisma from "../../../prisma-client";
import EntityNotFoundError from "../../../errors/EntityNotFoundError";

export const listProjects: RequestHandler = async (
  req: Request,
  res: Response
) => {
  const projects = await prisma.project.findMany({
    where: {
      user_id: req.auth?.payload.sub,
    },
  });
  res.status(200).json({ projects });
};

export const getProject: RequestHandler = async (
  req: Request,
  res: Response
) => {
  const project = await prisma.project.findUnique({
    where: { id: req.params.id, user_id: req.auth?.payload.sub },
  });

  if (!project) {
    throw new EntityNotFoundError({
      message: "Project not found",
      statusCode: 404,
      code: "ERR_NF",
    });
  }
  res.status(200).json({ project });
};

export const listProjectTasks: RequestHandler = async (
  req: Request,
  res: Response
) => {
  const tasks = await prisma.task.findMany({
    where: {
      project_id: req.params.id,
      user_id: req.auth?.payload.sub,
    },
  });
  res.status(200).json([]);
};

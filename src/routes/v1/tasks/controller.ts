import { Request, Response, RequestHandler } from "express";

import { repository } from "@/data/repositories";
import { encodeBase64, getPaginationParameters } from "@/utils";

export const listTasks: RequestHandler = async (
  req: Request,
  res: Response
) => {
  // const { page, perPage, limit, offset } = getPaginationParameters(req);
  // const result = await repository.listTasks(
  //   { limit, offset },
  //   req.auth?.payload.sub
  // );
  // res.status(200).json({
  //   tasks: result.tasks,
  //   page,
  //   per_page: perPage,
  //   total_Page: Math.ceil(result.totalCount / perPage),
  //   totalConut: result.totalCount,
  // });

  const { limit, nextCursor, prevCursor } = getPaginationParameters(req);

  const result = await repository.listTasks(
    {
      limit,
      nextCursor,
      prevCursor,
    },
    req.auth?.payload.sub
  );

  res.status(200).json({
    tasks: result.tasks,
    nextCursor: result.nextCursor
      ? encodeBase64(result.nextCursor.toISOString())
      : null,
    prevCursor: result.prevCursor
      ? encodeBase64(result.prevCursor.toISOString())
      : null,
  });
};

export const getTasks: RequestHandler = async (req: Request, res: Response) => {
  const task = await repository.getTask(req.params.id, req.auth?.payload.sub);
  res.status(200).json({ task });
};

export const createTask = async (req: Request, res: Response) => {
  const task = await repository.createTask(req.body, req.auth?.payload.sub);

  res.status(201).json({ task });
};

export const updateTask = async (req: Request, res: Response) => {
  const task = await repository.updateTask(
    req.params.id,
    req.body,
    req.auth?.payload.sub
  );

  res.status(200).json({ task });
};

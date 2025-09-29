import { Router } from "express";

import { getTasks, listTasks, createTask, updateTask } from "./controller";
import authenticateUser from "@/middleware/authenticate-user";
import validateRequest from "@/middleware/validate-request";
import { createTaskSchema, updateTaskSchema } from "@/data/request-schemas";

const tasks: Router = Router();

tasks.use(authenticateUser);
tasks.get("/", listTasks);
tasks.get("/:id", getTasks);
tasks.post("/", validateRequest(createTaskSchema), createTask);
tasks.put("/:id", validateRequest(updateTaskSchema), updateTask);

export default tasks;

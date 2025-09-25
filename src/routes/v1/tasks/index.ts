import { Router } from "express";

import { getTasks, listTasks } from "./controller";

const tasks: Router = Router();

tasks.get("/", listTasks);
tasks.get("/:id", getTasks);

export default tasks;

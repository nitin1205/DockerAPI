import { Router } from "express";

import { getTasks, listTasks } from "./controller";
import authenticateUser from "../../../middleware/authenticate-user";

const tasks: Router = Router();

tasks.use(authenticateUser);
tasks.get("/", listTasks);
tasks.get("/:id", getTasks);

export default tasks;

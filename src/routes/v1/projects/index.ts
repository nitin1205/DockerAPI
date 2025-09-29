import { Router } from "express";

import authenticateUser from "@/middleware/authenticate-user";
import { getProject, listProjects, listProjectTasks } from "./controller";

const projects: Router = Router();

projects.use(authenticateUser);
projects.get("/", listProjects);
projects.get("/:id", getProject);
projects.get("/:id/tasks", listProjectTasks);

export default projects;

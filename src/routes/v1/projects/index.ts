import { Router } from "express";

import { getProject, listProjects, listProjectTasks } from "./controller";
import authenticateUser from "../../../middleware/authenticate-user";

const projects: Router = Router();

projects.use(authenticateUser);
projects.get("/", listProjects);
projects.get("/:id", getProject);
projects.get("/:id/tasks", listProjectTasks);

export default projects;

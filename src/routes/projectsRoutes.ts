import { Router } from 'express';
import { ProjectsController } from '../controllers/ProjectsController';

const routes = Router();
const projectsController = new ProjectsController();

routes.get('/projects', projectsController.listar);

export default routes;

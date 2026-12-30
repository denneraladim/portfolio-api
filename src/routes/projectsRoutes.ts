import { Router } from 'express';
import { ProjectsController } from '../controllers/ProjectsController';

const routes = Router();
const projectsController = new ProjectsController();

/**
 * @swagger
 * /projects:
 *   get:
 *     summary: Lista os projetos do portfólio
 *     responses:
 *       200:
 *         description: Lista de projetos retornada com sucesso
 */
routes.get('/projects', projectsController.listar);

export default routes;

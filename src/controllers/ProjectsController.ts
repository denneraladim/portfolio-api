import type { Request, Response } from 'express';
import type { Project } from '../types/project';

const projects: Project[] = [
  {
    id: 1,
    title: 'portfolio-api',
    description: 'API do meu portfólio',
    technologies: ['Node.js', 'TypeScript', 'Express'],
    repositoryUrl: 'https://github.com/denneraladim/portfolio-api',
  },
];

export class ProjectsController {
  listar = (_req: Request, res: Response) => {
    res.status(200).json(projects);
  };
}

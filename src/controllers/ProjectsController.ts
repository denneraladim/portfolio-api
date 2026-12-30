import type { Request, Response } from 'express';
import type { Project } from '../types/project';

const projects: Project[] = [
  {
    id: 1,
    titulo: 'Agência Turismo',
    descricao:
      'Sistema full-stack de uma agência de turismo fictícia, com área administrativa. React, TypeScript, Axios, Node.js e PostgreSQL (Neon).',
    url: 'https://agencia-turismo-frontend.vercel.app/',
    url_github: 'https://github.com/denneraladim/agencia-turismo-frontend',
    url_github_backend: 'https://github.com/denneraladim/agencia-turismo-api',
    imagem: '/projetos/agencia-turismo.png',
  },
];

export class ProjectsController {
  listar = (_req: Request, res: Response) => {
    res.status(200).json(projects);
  };
}

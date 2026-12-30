import type { Request, Response } from 'express';
import { describe, expect, it, vi } from 'vitest';
import { ProjectsController } from './ProjectsController';

const chamarListar = () => {
  const res = { status: vi.fn().mockReturnThis(), json: vi.fn() };
  new ProjectsController().listar({} as Request, res as unknown as Response);
  return res;
};

describe('ProjectsController.listar', () => {
  it('responde com status 200', () => {
    expect(chamarListar().status).toHaveBeenCalledWith(200);
  });

  it('devolve projetos com os campos obrigatórios', () => {
    const projetos = chamarListar().json.mock.calls[0]?.[0];

    expect(projetos.length).toBeGreaterThan(0);
    for (const projeto of projetos) {
      expect(projeto).toMatchObject({
        id: expect.any(Number),
        titulo: expect.any(String),
        descricao: expect.any(String),
        url: expect.stringMatching(/^https:\/\//),
        url_github: expect.stringMatching(/^https:\/\/github\.com\//),
      });
    }
  });

  it('não repete id', () => {
    const projetos: { id: number }[] = chamarListar().json.mock.calls[0]?.[0];

    expect(new Set(projetos.map((projeto) => projeto.id)).size).toBe(projetos.length);
  });
});

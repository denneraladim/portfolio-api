import type { Request, Response } from 'express';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const origemLiberada = async (origem: string) => {
  const { corsConfigurado } = await import('./cors.js');
  const setHeader = vi.fn();
  const req = { method: 'GET', headers: { origin: origem } } as Request;
  const res = { setHeader, getHeader: vi.fn() } as unknown as Response;

  corsConfigurado(req, res, vi.fn());

  return setHeader.mock.calls.find(([nome]) => nome === 'Access-Control-Allow-Origin')?.[1];
};

describe('corsConfigurado', () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('libera o endereço local quando CORS_ORIGIN não existe', async () => {
    vi.stubEnv('CORS_ORIGIN', undefined);

    expect(await origemLiberada('http://localhost:5173')).toBe('http://localhost:5173');
  });

  it('aceita várias origens, com espaços e barra no final', async () => {
    vi.stubEnv('CORS_ORIGIN', 'https://um.exemplo.com/, https://dois.exemplo.com');

    expect(await origemLiberada('https://um.exemplo.com')).toBe('https://um.exemplo.com');
    expect(await origemLiberada('https://dois.exemplo.com')).toBe('https://dois.exemplo.com');
  });

  it('não libera origem fora da lista', async () => {
    vi.stubEnv('CORS_ORIGIN', 'https://um.exemplo.com');

    expect(await origemLiberada('https://outro.exemplo.com')).toBeUndefined();
  });
});

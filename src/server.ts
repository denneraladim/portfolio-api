import 'dotenv/config';
import express, { type ErrorRequestHandler } from 'express';
import { corsConfigurado } from './config/cors';
import { setupSwagger } from './config/swagger';
import projectsRoutes from './routes/projectsRoutes';

const app = express();

app.disable('x-powered-by');

app.use(corsConfigurado);
app.use(express.json());

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  next();
});

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Verifica se a API está no ar
 *     responses:
 *       200:
 *         description: API no ar
 */
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use(projectsRoutes);

if (process.env.MODO_DESENVOLVIMENTO === 'true') {
  setupSwagger(app);
}

const tratarErro: ErrorRequestHandler = (erro, _req, res, _next) => {
  const status = erro.status ?? 500;
  if (status >= 500) console.error(erro);
  res.status(status).json({ error: status >= 500 ? 'Erro interno. Tente novamente.' : 'Requisição inválida.' });
};
app.use(tratarErro);

const PORT = process.env.PORT || 3000;

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`Servidor rodando na porta ${PORT}`);
});

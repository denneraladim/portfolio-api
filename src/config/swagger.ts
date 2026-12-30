import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Express } from 'express';

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Portfólio API',
      version: '1.0.0',
      description: 'Documentação da API do meu portfólio.',
    },
    // Endereço relativo: o Swagger chama o mesmo servidor que abriu a página
    servers: [{ url: '/' }],
  },
  apis: ['./src/server.ts', './src/routes/*.ts'],
};

const swaggerSpec = swaggerJSDoc(options);

export const setupSwagger = (app: Express) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};

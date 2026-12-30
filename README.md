# portfolio-api

API do meu portfólio, feita com Node.js, TypeScript e Express. Ela entrega os projetos exibidos no [meu portfólio](https://portfolio-frontend-topaz-pi.vercel.app/), cujo código fica no repositório `portfolio-frontend`.

![Página de projetos do portfólio, com o card da Agência Turismo](docs/portfolio.png)

## Tecnologias

- [Node.js](https://nodejs.org/) e [TypeScript](https://www.typescriptlang.org/docs/)
- [Express 5](https://expressjs.com/)
- [CORS](https://github.com/expressjs/cors) e [dotenv](https://github.com/motdotla/dotenv)
- [Swagger](https://swagger.io/) (documentação das rotas em desenvolvimento)

## API publicada

Hospedada no Render: https://portfolio-api-kw1f.onrender.com

- [Verificar se está no ar](https://portfolio-api-kw1f.onrender.com/health)
- [Ver os projetos](https://portfolio-api-kw1f.onrender.com/projects)

No plano gratuito, o primeiro acesso após um tempo sem uso pode demorar cerca de um minuto.

## Requisitos

- Node.js 22.9 ou superior
- npm

## Como rodar

```bash
git clone https://github.com/denneraladim/portfolio-api.git
cd portfolio-api
npm install
```

Crie um arquivo `.env` na raiz, usando o `.env.example` como modelo:

```
PORT=3000
CORS_ORIGIN=http://localhost:5173
MODO_DESENVOLVIMENTO=true
```

`CORS_ORIGIN` é o endereço do site que pode consumir a API. Para liberar mais de um, separe por vírgula, sem espaços.

Com `MODO_DESENVOLVIMENTO=true`, a documentação Swagger fica em http://localhost:3000/api-docs.

Depois inicie o servidor:

```bash
npm run dev
```

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | roda o servidor e reinicia a cada alteração |
| `npm run build` | compila o projeto para `dist/` |
| `npm start` | roda a versão compilada (execute o build antes) |
| `npm run typecheck` | verifica os tipos sem compilar |

## Rotas

| Método | Rota | Resposta |
|---|---|---|
| GET | `/health` | `{ "status": "ok" }` |
| GET | `/projects` | lista de projetos do portfólio |

Exemplo de resposta de `/projects`:

```json
[
  {
    "id": 1,
    "titulo": "Agência Turismo",
    "descricao": "Sistema full-stack de uma agência de turismo fictícia...",
    "url": "https://agencia-turismo-frontend.vercel.app/",
    "url_github": "https://github.com/denneraladim/agencia-turismo-frontend",
    "url_github_backend": "https://github.com/denneraladim/agencia-turismo-api",
    "imagem": "/projetos/agencia-turismo.png"
  }
]
```

Os campos `url_github_backend` e `imagem` são opcionais.

## Como adicionar um projeto

Inclua um item na lista em [src/controllers/ProjectsController.ts](src/controllers/ProjectsController.ts). O site mantém uma cópia da lista em `src/data/projetos.ts`, usada enquanto a API não responde, então inclua o item lá também. A imagem fica na pasta `public/projetos/` do site.

## Estrutura

```
src/
├── config/        CORS e Swagger
├── controllers/   respostas das rotas
├── routes/        definição das rotas
├── types/         formato dos dados
└── server.ts      configura o Express e inicia o servidor
```

## Publicação no Render

| Campo | Valor |
|---|---|
| Build Command | `npm install --include=dev && npm run build` |
| Start Command | `npm start` |
| Variável `CORS_ORIGIN` | endereço do site publicado |

Não defina `PORT`: o Render já faz isso.

## Licença

O código está sob a licença MIT (veja o arquivo [LICENSE](LICENSE)).
A licença não inclui meus dados pessoais nem os textos dos meus projetos.

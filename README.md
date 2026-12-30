# portfolio-api

API do meu portfólio, feita com Node.js, TypeScript e Express.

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

## Estrutura

```
src/
├── config/
├── controllers/
├── routes/
├── types/
└── server.ts
```

## Licença

O código está sob a licença MIT (veja o arquivo [LICENSE](LICENSE)).
A licença não inclui meus dados pessoais nem os textos dos meus projetos.

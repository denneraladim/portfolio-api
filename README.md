# Portfólio API (Node)

API do meu portfólio, feita com Node.js, TypeScript e Express. Ela entrega os projetos exibidos no meu portfólio, cujo código fica no repositório [portfolio-frontend](https://github.com/denneraladim/portfolio-frontend).

🔗 Site que usa esta API: https://portfolio-frontend-topaz-pi.vercel.app/

> API somente leitura: a lista de projetos fica no próprio código, sem banco de dados.

## Documentação

### Ferramentas

- [Node.js](https://nodejs.org/pt-br) 22.9 ou superior
- [Express](https://expressjs.com/pt-br/) 5
- [TypeScript](https://www.typescriptlang.org/)
- [tsx](https://tsx.is/)
- [Swagger](https://swagger.io/)
- [Vitest](https://vitest.dev/)
- [cors](https://github.com/expressjs/cors)

## Como rodar este projeto

É preciso ter o [Node.js](https://nodejs.org/pt-br) 22.9 ou superior.

```bash
git clone https://github.com/denneraladim/portfolio-api.git
cd portfolio-api
npm install
```

### Arquivo `.env`

Crie o arquivo `.env` na raiz do projeto, como no exemplo em [Variáveis de Ambiente](#variáveis-de-ambiente). Ele não vai para o GitHub.

### Iniciar a aplicação

```bash
npm run dev
```

## Bibliotecas

Já vêm com o `npm install`. Estes foram os comandos usados para instalar cada uma:

      npm i express
      npm i cors
      npm i swagger-ui-express swagger-jsdoc
      npm i --save-dev typescript tsx @types/node@22
      npm i --save-dev @types/express @types/cors
      npm i --save-dev @types/swagger-ui-express @types/swagger-jsdoc
      npm i --save-dev vitest@4 vite@6

## Variáveis de Ambiente

No computador, ficam no `.env` (ele não vai para o GitHub). Exemplo:

```env
MODO_DESENVOLVIMENTO=true
```

- `MODO_DESENVOLVIMENTO`: `true` só no seu computador. Liga a documentação Swagger, em `/api-docs`. Nunca defina no servidor.
- `PORT`: porta da API. O Render define a dele sozinho; no computador não precisa definir.
- `CORS_ORIGIN`: endereço do site que pode consumir a API. Para liberar mais de um, separe por vírgula, sem espaços. No computador não precisa definir.

## Swagger (API)

Disponível **somente em modo de desenvolvimento**: adicione `MODO_DESENVOLVIMENTO=true` ao `.env` do seu computador, rode `npm run dev` e abra o endereço da API com `/api-docs` no final.

> Nunca defina `MODO_DESENVOLVIMENTO` no servidor. Sem ela, a documentação fica desligada.

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | roda o servidor e reinicia a cada alteração |
| `npm run build` | compila o projeto para `dist/` |
| `npm start` | roda a versão compilada (execute o build antes) |
| `npm run typecheck` | verifica os tipos sem compilar |
| `npm test` | roda os testes unitários |

## Testes

Os testes usam o [Vitest](https://vitest.dev), o mesmo do frontend. Eles não sobem a API e não precisam de `.env`.

```bash
npm test
```

### Testes unitários

Cada arquivo de teste fica ao lado do código, com o nome terminado em `.test.ts`, e chama a função direto.

| Arquivo | O que confere |
|---|---|
| [ProjectsController.test.ts](src/controllers/ProjectsController.test.ts) | resposta com status 200, campos obrigatórios dos projetos e `id` sem repetição |
| [cors.test.ts](src/config/cors.test.ts) | endereço local liberado por padrão, várias origens em `CORS_ORIGIN` e bloqueio de origem fora da lista |

O GitHub roda a checagem de tipos, os testes e o build a cada push no `main` e em cada pull request ([ci.yml](.github/workflows/ci.yml)).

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

Inclua um item na lista em [src/controllers/ProjectsController.ts](src/controllers/ProjectsController.ts). O site busca a lista somente na API, então não é preciso cadastrar o projeto nele. Se o projeto tiver imagem, coloque o arquivo na pasta `public/projetos/` do site.

## Estrutura

```
src/
├── config/        CORS e Swagger
├── controllers/   respostas das rotas
├── routes/        definição das rotas
├── types/         formato dos dados
└── server.ts      configura o Express e inicia o servidor
```

## Hospedagem

### Render

A API roda no Render: https://portfolio-api-kw1f.onrender.com/health

O site fica na Vercel: https://portfolio-frontend-topaz-pi.vercel.app

- As variáveis de ambiente de produção (veja [Variáveis de Ambiente](#variáveis-de-ambiente)) são configuradas no painel do Render, nunca no código.
- No Render é usada `CORS_ORIGIN`, com o endereço do site publicado. Não defina `MODO_DESENVOLVIMENTO` nem `PORT`.
- Build: `npm install --include=dev && npm run build`. Início: `npm start`.
- No plano gratuito o servidor dorme quando fica sem uso, então o primeiro acesso pode demorar um pouco.

## Arquitetura de Segurança

### Proteção de dados e da API

- **Somente leitura:** não há login, banco de dados, upload nem rotas que alterem informações.
- **CORS restrito:** libera só as origens de `CORS_ORIGIN` e apenas o método `GET`.
- **Erros genéricos:** a resposta não traz detalhes internos do servidor.
- **Cabeçalhos:** `X-Powered-By` desativado e `X-Content-Type-Options: nosniff` nas respostas.
- **Swagger:** só é ativado com `MODO_DESENVOLVIMENTO=true`. Não defina essa variável no Render.
- **Variáveis de ambiente:** a configuração fica no `.env`, que não vai para o GitHub.

## Licença

O código está sob a licença MIT (veja o arquivo [LICENSE](LICENSE)).
A licença não inclui meus dados pessoais nem os textos dos meus projetos.

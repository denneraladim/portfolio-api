import express from "express";
import type { Project } from "./types/project.js";

const app = express();
const port = Number(process.env.PORT) || 3000;

const projects: Project[] = [
  {
    id: 1,
    title: "portfolio-api",
    description: "API do meu portfólio",
    technologies: ["Node.js", "TypeScript", "Express"],
    repositoryUrl: "https://github.com/denneraladim/portfolio-api",
  },
];

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/projects", (_req, res) => {
  res.json(projects);
});

app.listen(port, (error) => {
  if (error) throw error;
  console.log(`Servidor rodando em http://localhost:${port}`);
});

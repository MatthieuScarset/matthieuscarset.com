# matthieuscarset.com

Personal portfolio and knowledge base for Matthieu Scarset.

## Stack

- React + Vite for the static, interactive portfolio
- FastAPI for the personal RAG API (next phase)
- Regex retrieval first, then PostgreSQL + pgvector
- Docker images for local development and deployment

## Frontend

```bash
npm install
npm run dev
```

Build the static site:

```bash
npm run build
```

Build and run the production image:

```bash
docker compose up --build
```

The machine-readable resources are available at `/llm.txt` and `/humans.txt`.

# Interseguro

Pipeline de factorización QR: Go API → Node API → Frontend.

## Requisitos

- Docker

## Cómo levantar

```bash
docker compose up --build
```

| App      | URL                    |
| -------- | ---------------------- |
| go-api   | http://localhost:8080  |
| node-api | http://localhost:3000  |
| frontend | http://localhost:5173  |

## Uso

1. Abre http://localhost:5173.
2. Pega una matriz JSON (`[[1,2],[3,4],[5,6]]`) o usa un ejemplo.
3. Pulsa «Calcular»: se muestra Q/R (Go API) y las estadísticas (Node API).

Endpoints: `POST /matrix/qr` (Go) y `POST /stats/analyze` (Node).

## Variables de entorno

Opcionales si levantas las apps sin Docker (cada app tiene un `.env.example` que puedes copiar a `.env`):

| App      | Variable            | Default                 | Descripción          |
| -------- | ------------------- | ----------------------- | -------------------- |
| go-api   | `PORT`              | `8080`                  | Puerto HTTP          |
| node-api | `PORT`              | `3000`                  | Puerto HTTP          |
| frontend | `VITE_GO_API_URL`   | `http://localhost:8080` | URL de la Go API     |
| frontend | `VITE_NODE_API_URL` | `http://localhost:3000` | URL de la Node API   |

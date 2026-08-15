# Interseguro

Pipeline de factorización QR: Go API → Node API → Frontend.

## Requisitos

- Node 20+
- Go 1.21+

## Cómo levantar

Levanta `go-api` y `node-api` y luego el frontend:

| App      | Puerto | Comando                                     |
| -------- | ------ | ------------------------------------------- |
| go-api   | 8080   | `cd go-api && go run ./cmd/server`          |
| node-api | 3000   | `cd node-api && npm install && npm start`   |
| frontend | 5173   | `cd frontend && npm install && npm run dev` |

## Variables de entorno

Todas son opcionales (cada app tiene un `.env.example` que puedes copiar a `.env`):

| App      | Variable            | Default                 | Descripción        |
| -------- | ------------------- | ----------------------- | ------------------ |
| go-api   | `PORT`              | `8080`                  | Puerto HTTP        |
| node-api | `PORT`              | `3000`                  | Puerto HTTP        |
| frontend | `VITE_GO_API_URL`   | `http://localhost:8080` | URL de la Go API   |
| frontend | `VITE_NODE_API_URL` | `http://localhost:3000` | URL de la Node API |

## Uso

1. Abre http://localhost:5173.
2. Pega una matriz JSON (`[[1,2],[3,4],[5,6]]`) o usa un ejemplo.
3. Pulsa «Calcular»: se muestra Q/R (Go API) y las estadísticas (Node API).

Endpoints: `POST /matrix/qr` (Go) y `POST /stats/analyze` (Node).

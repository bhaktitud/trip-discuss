# trip-discuss

## Monorepo layout

This repository is organized into separate frontend and backend workspaces.

- `ai-context/`
- `backend/`
- `frontend/`
- `run-all.sh` — run backend and frontend together

## Root commands

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run backend only:
   ```bash
   npm run backend:dev
   ```
3. Run frontend only:
   ```bash
   npm run frontend:dev
   ```
4. Run both together:
   ```bash
   npm run dev:all
   ```

### Key APIs

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/trips`
- `GET /api/v1/trips/:tripId`
- `POST /api/v1/trips` (protected)
- `POST /api/v1/trips/:tripId/join` (protected)
- `POST /api/v1/payments/:paymentId/pay` (protected)

### WebSocket Events

- `join_room`
- `send_message`
- `receive_message`
- `system_message`
- `participant_joined`
- `payment_success`
- `trip_updated`

### API Documentation

Open the API docs in your browser:

```bash
http://localhost:4000/api-docs
```

You can use the Swagger UI to test:

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/trips`
- `GET /api/v1/trips/{tripId}`
- `POST /api/v1/trips`
- `POST /api/v1/trips/{tripId}/join`
- `POST /api/v1/payments/{paymentId}/pay`

### Architecture

- Express + TypeScript
- Prisma ORM with PostgreSQL schema
- Socket.IO real-time chat
- Redis caching and pub/sub
- JWT auth middleware
- Clean architecture: controllers, services, repositories

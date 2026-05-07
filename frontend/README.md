# Trip Discuss Frontend

This package contains the frontend workspace for the monorepo.

## Architecture

- Next.js App Router
- TypeScript
- Tailwind CSS
- Zustand for shared state when needed
- API client in `lib/api.ts`
- Feature folder structure under `features/trip`
- Presentational UI in `components/ui`

## Scripts

- `npm run dev` - start frontend in development mode
- `npm run build` - build production frontend
- `npm run test` - run Jest tests

## Notes

This frontend package is intentionally isolated from the backend until integration is added.
API calls are centralized through `lib/api.ts` and feature hooks use `features/trip/trip.api.ts`.

# Umoja Community API

A NestJS REST API starter for the Umoja Community platform.

## Run locally

Requires Node.js 20.9+.

```bash
npm install
npm run start:dev
```

The global API prefix is `/api`. Communities are stored in memory for Week 1 and reset when the server restarts.

## Communities endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/communities` | List communities; optional `?search=` filters by name |
| GET | `/api/communities/:id` | Get one community; 404 if missing |
| POST | `/api/communities` | Create a community |

See [docs/design.md](docs/design.md) for the design document.

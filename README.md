# Analog Messenger

Expo + React Native messenger MVP for iOS and Android, with an Express + PostgreSQL API.

## Current development mode

Phone authentication currently runs without OTP: the API normalizes the phone
number, finds or creates the user, and opens a revocable session. Access tokens
are short-lived JWTs; refresh tokens are rotated and stored only as hashes in
PostgreSQL. The mobile app keeps its tokens in Expo SecureStore and restores the
session when the app starts. Direct conversations and messages are persisted in
PostgreSQL and synchronized over authenticated WebSockets. Eskiz OTP integration
is intentionally deferred.

## Install and verify

```bash
npm install
npm run api:prisma:generate
npm run typecheck
npm test
```

## Local backend

```powershell
docker compose up -d postgres
Copy-Item apps/api/.env.example apps/api/.env
npm run api:prisma:migrate
npm run api:dev
```

In another terminal:

```bash
npm run mobile:start
```

Android Emulator uses `http://10.0.2.2:4000` by default; iOS Simulator uses
`http://localhost:4000`. For a physical phone, copy
`apps/mobile/.env.example` to `apps/mobile/.env` and set the computer's LAN IP.

## Implemented

- Typed root stack and Chatlar, Kontaktlar, Sozlamalar bottom tabs
- Chat list search and direct/group/channel filters
- Searchable local contacts with registered and invite states
- Duplicate-safe Contacts to Direct Chat flow
- Central typed conversation and message state
- Conversation view, empty-message state, and local message composer
- PostgreSQL + Prisma `User` and revocable `Session` models
- Phone find-or-create login, JWT access token and rotating refresh token
- Secure mobile token storage, startup session restore and logout
- Transaction-safe direct-conversation uniqueness in PostgreSQL
- Persistent cursor-paginated messages with idempotent client message IDs
- Authenticated `message.created` WebSocket delivery and reconnect synchronization

## Messaging API

All REST endpoints require `Authorization: Bearer <accessToken>`.

- `POST /v1/conversations/direct` — body `{ "participantPhoneNumber": "+998..." }`; returns `{ conversation }`, creating it or returning the unique existing direct conversation.
- `GET /v1/conversations` — returns `{ conversations }` for the authenticated member.
- `GET /v1/conversations/:id/messages?limit=30&cursor=<opaque>` — returns chronological `{ items, nextCursor }`; the cursor requests the next older page.
- `POST /v1/conversations/:id/messages` — body `{ "clientMessageId": "...", "body": "..." }`; returns `{ message, created }`. Reusing the same client ID and body returns the original message.

Connect to `/v1/ws`, then immediately send:

```json
{ "type": "auth", "accessToken": "..." }
```

The server responds with `auth.ok`. Conversation members receive:

```json
{ "type": "message.created", "message": { "id": "...", "conversationId": "..." } }
```

Invalid, expired, or revoked sessions are closed with WebSocket code `4401`.

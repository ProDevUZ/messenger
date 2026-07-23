# Analog Messenger

Expo + React Native messenger MVP for iOS and Android.

## Current development mode

Authentication is intentionally deferred. The app opens with a local development
session so the messaging experience can be built and tested first. There is no
backend or restart persistence yet.

## Commands

```bash
npm install
npm run typecheck
npm run mobile:start
```

## Implemented

- Typed root stack and Chatlar, Kontaktlar, Sozlamalar bottom tabs
- Chat list search and direct/group/channel filters
- Searchable local contacts with registered and invite states
- Duplicate-safe Contacts → Direct Chat flow
- Central typed conversation and message state
- Conversation view, empty-message state, and local message composer

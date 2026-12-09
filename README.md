# CameraLens

CameraLens is a monorepo with an Expo React Native app and a Go API.

## Requirements

- Node.js 20.19.4 or newer
- Go 1.23 or newer
- npm

## Getting started

Install the JavaScript dependencies from the repository root:

```sh
npm install
```

Start the API and mobile app in separate terminals:

```sh
npm run dev:api
npm run dev:mobile
```

The API listens on `http://localhost:8080`; `GET /healthz` returns its health status. Expo Go can open the mobile app by scanning the QR code printed by Expo.

Run the mobile TypeScript check with `npm run typecheck`.

## Structure

- `apps/mobile`: Expo + React Native application
- `apps/api`: Go HTTP API
# Aether

Aether is a terminal-sharing project that uses WebSocket signaling to establish a WebRTC connection between a host CLI and a browser viewer.

## Workspaces

- `agent/` will run the host CLI and manage the local terminal session.
- `server/` will coordinate connections between hosts and viewers.
- `web/` will provide the browser terminal viewer.

## Development setup

Use Node.js 24 LTS and run `npm ci` from the repository root. The initial scaffold contains the workspace manifests and shared TypeScript configuration.

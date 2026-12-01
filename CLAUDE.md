# Lamp Controller — CLAUDE.md

## Project Overview

A static Vite + React + TypeScript single-page app for controlling Shelly smart home devices over their local HTTP API. Hosted on GitHub Pages. Only functional when the browser is on the home WiFi network.

## Architecture

### Request Flow

```
Browser (home WiFi)
  → https://proxy.stefangeneralao.com/{deviceId}/{shellyEndpoint}
  → Caddy reverse proxy on Raspberry Pi (192.168.0.189)
  → Shelly device HTTP API (e.g. http://192.168.0.201)
```

- All Shelly API calls are **client-side** (`fetch` from the browser). No server-side API routes.
- The proxy is only reachable on the home LAN. Outside the apartment all fetches silently fail.
- DNS for `proxy.stefangeneralao.com` resolves to `192.168.0.189` via dnsmasq on the Pi.
- TLS is terminated by Caddy using a Let's Encrypt cert (Cloudflare DNS challenge).

### Infrastructure

- **GitHub Pages** — hosts the static Vite build, globally over HTTPS
- **GitHub Actions** — builds and deploys to GitHub Pages on push to main
- **Raspberry Pi 3 Model B** (192.168.0.189) — runs Caddy + dnsmasq, always-on on home LAN
- **Cloudflare** — DNS for stefangeneralao.com, DNS-only (not proxied)
- **TP-Link AX1500** — home router, DHCP primary DNS set to 192.168.0.189

## Devices

Defined in `src/lib/devices.ts` (id, name, gen, ip). Request routing (id → IP) lives in `/etc/caddy/Caddyfile` on the Pi; the `ip` in the app is only used to link to the Shelly dashboard.

| id        | name                       | gen | IP            |
| --------- | -------------------------- | --- | ------------- |
| shelly-0  | Plantor                    | 1   | 192.168.0.200 |
| shelly-1  | Julstjärna sovrum          | 1   | 192.168.0.201 |
| shelly-2  | Aniniput                   | 3   | 192.168.0.202 |
| shelly-3  | Kontor                     | 1   | 192.168.0.203 |
| shelly-4  | Matbord                    | 1   | 192.168.0.204 |
| shelly-5  | Soffa                      | 1   | 192.168.0.205 |
| shelly-6  | Slinga sovrum              | 3   | 192.168.0.206 |
| shelly-7  | Julslinga utomhus          | 3   | 192.168.0.236 |
| shelly-8  | Julstjärna fågelfönster    | 3   | 192.168.0.53  |
| shelly-9  | Julstjärna högtalarfönster | 3   | 192.168.0.112 |
| shelly-10 | Julstjärna bordsfönster    | 1   | 192.168.0.113 |
| shelly-11 | Julstjärna köksfönster     | 3   | 192.168.0.151 |

When adding or moving a device, update `src/lib/devices.ts`, the Caddyfile and this table.

## Environment Variables

| Variable         | Description                                                            |
| ---------------- | ---------------------------------------------------------------------- |
| `VITE_PROXY_URL` | Base URL for the Caddy proxy, e.g. `https://proxy.stefangeneralao.com` |

- Local development: set in `.env.local` (not committed)
- Production: set as a secret in GitHub Actions (injected at build time)

## Shelly Gen1 API Reference

All requests are plain HTTP GET. The proxy strips the `/{deviceId}` prefix before forwarding.

### Relay Control

```
GET /relay/0?turn=on
GET /relay/0?turn=off
GET /relay/0?turn=toggle
GET /relay/0                          — read current state
```

Response includes `ison` (bool), `has_timer` (bool).

### Device Status

```
GET /status                           — full status: relay, wifi, uptime
```

### Scheduling (stored on-device, runs without the app)

```
GET /settings/relay/0                 — read current schedule rules
GET /settings/relay/0?schedule=true&schedule_rules=HHMM-WEEKDAYS-on/off
```

Schedule rule format: `HHMM-WEEKDAYS-action`

- `HHMM` — 24h time, e.g. `2300`
- `WEEKDAYS` — string of digits 0–6, where 0 = Monday and 6 = Sunday, e.g. `0123456` for every day, `01234` for weekdays
- `action` — `on` or `off`
- Multiple rules comma-separated, e.g. `2300-0123456-off,0700-01234-on`

## Issue Backlog

The issue backlog is tracked on **GitHub Issues** for this repository.

When asked to pick up the next issue:
1. Use `gh issue list` to find the next open issue
2. Implement it
3. Close the issue with `gh issue close <number>` after the implementation is done

## Development

```bash
npm install
npm run dev
```

## Deployment

Push to `main` → GitHub Actions builds → deploys to GitHub Pages automatically.

The GitHub Actions workflow should:

1. Run `npm install`
2. Run `npm run build`
3. Deploy `dist/` to GitHub Pages using the official `actions/deploy-pages` Action
4. Inject `VITE_PROXY_URL` from GitHub Actions secrets at build time

## Git Commits

- Commit messages must be a single short sentence — no body, no bullet points, no "Co-authored-by" trailer.

## Design Principles

- **Mobile first** — design for small screens first, scale up for larger ones
- Use a single-column layout on mobile, touch-friendly tap targets (min 44x44px)
- Tailwind breakpoints: base styles = mobile, `md:` = tablet and up
- Keep the UI minimal — this is a utility app used quickly, often in a dark room

<div align="center">

# Uta

**A powerful Discord music (multi-)bot.**

Energetic · Colorful · Futuristic · Musical · Playful

<a href="https://creativecommons.org/licenses/by-nc-nd/4.0/"><img src="https://img.shields.io/badge/license-CC%20BY--NC--ND%204.0-F21D2F.svg" alt="License: CC BY-NC-ND 4.0"></a>
<img src="https://img.shields.io/badge/TypeScript-00D9E8?logo=typescript&logoColor=FFFDFD" alt="TypeScript">
<img src="https://img.shields.io/badge/Node.js-24-FFD500?logo=nodedotjs&logoColor=111111" alt="Node.js 24">
<img src="https://img.shields.io/badge/Docker-ready-F21D2F?logo=docker&logoColor=FFFDFD" alt="Docker">

</div>

## Brand palette

Uta runs on a 60/30/10 color system: a pure white base, one vibrant red brand accent, one electric cyan highlight, with yellow reserved for secondary accents.

| Swatch | Name | Hex | Role |
| --- | --- | --- | --- |
| 🟥 | Vibrant Red | `#F21D2F` | Brand accent — primary embeds, splash, logo, CTAs (30%) |
| ⬜ | Pure White | `#FFFDFD` | Base surface — embed bodies, docs, UI background (60%) |
| 🟦 | Electric Cyan | `#00D9E8` | Highlights — success states, now-playing accents (10%) |
| 🟨 | Yellow | `#FFD500` | Warning states, badges, secondary emphasis |

The palette lives in [`src/config/colors.ts`](./src/config/colors.ts) and drives every embed through `createEmbed()`:

| Embed type | Color |
| --- | --- |
| `info` | the configured brand color (default `#F21D2F`) |
| `success` | `#00D9E8` |
| `warn` | `#FFD500` |
| `error` | `#A41320` (shade of the brand red, kept distinct from info) |

Change the live brand color at runtime with `setup embedcolor <hex>` (developer-only).

## Features

- Production-ready, no coding required
- Request channel feature for a seamless music experience
- YouTube Music, Spotify, SoundCloud, and direct file support
- Run multiple bot instances for different voice channels
- Smart audio pre-caching for smoother playback
- Built-in Google login via Puppeteer for cookie management
- Localized in 14 languages

## Installation

### Prerequisites

- [Node.js](https://nodejs.org) version `22.12.0` or higher (24 LTS recommended)
- [FFmpeg](https://ffmpeg.org/) for audio processing

> **Note**: Docker users don't need to install FFmpeg manually — it ships in the image.

### Standard setup (Node.js)

1. Install the prerequisites above
2. Clone this repository
3. Copy `.env.example` to `.env` and fill in the required values. `DISCORD_TOKEN` is required to start.
4. Install dependencies:

```sh
pnpm install
```

5. Build the project:

```sh
pnpm run build
```

6. Start the bot:

```sh
pnpm start
```

7. (Optional) Once the bot is online, set up a dedicated music channel:

```
<prefix>requestchannel <#channel>
```

Example: `!requestchannel #music-requests`

### Docker setup (recommended)

1. Create a `.env` file from `.env.example`
2. Create `dev.env` from `dev.env.example`, or remove the `dev.env` entry from `env_file`
3. Build and start:

```sh
docker compose up -d --build
```

4. Follow the logs:

```sh
docker logs -f uta-bot
```

Or without Compose:

```sh
docker build -t uta .
docker run -d \
  --name uta-bot \
  --env-file .env \
  -p "3000:3000" \
  -v uta:/app/cache \
  --restart unless-stopped \
  uta:latest
```

### Volume information

The `/app/cache` volume stores:

- the `yt-dlp` binary used for audio streaming
- `data.*` for persistent settings (embed color, request channels, player states)
- cached audio files (when audio caching is enabled)
- the cookie file and Chrome profile data from Google login (see [Cookies Setup](./docs/COOKIES_SETUP.md))

### Port information

`DEVTOOLS_PORT` (default `3000`) exposes the Chrome DevTools remote-debugging proxy used by `!login start` from a remote machine. Change it in `dev.env`; don't expose it publicly.

## Configuration

- `.env.example` — essential settings (Discord/Spotify tokens, prefix, IDs, palette-adjacent services)
- `dev.env.example` — optional developer settings (prefix/slash toggles, sharding, DevTools, debug mode)
- Bot settings (embed color, yes/no emoji, request-channel splash, alt prefix, default volume, selection type, audio cache) are stored in the database and managed with the developer-only `setup` command. Use `setup view` to list them.

## Multi-bot mode

Multi-bot mode is adaptive — no extra configuration needed.

- **Single token** → single bot mode
- **Multiple tokens (comma-separated)** → multi-bot mode is enabled automatically

```env
DISCORD_TOKEN="token1, token2, token3"
```

Features:

- The first token becomes the primary bot for general commands
- Each bot handles music commands for users in its voice channel
- Adaptive ordering — if the primary bot isn't in a server, the next available bot takes over
- Each bot requires its own Discord application

## Invite your bot

Build the invite URL with your application's client ID:

```
https://discord.com/oauth2/authorize?client_id=<CLIENT_ID>&permissions=4855722558221376&scope=bot%20applications.commands
```

The bot's own `invite` command generates a correctly scoped link at runtime.

## Documentation

- [Disclaimers](./docs/DISCLAIMERS.md) — important legal information
- [Cookies Setup](./docs/COOKIES_SETUP.md) — fix "Sign in to confirm you're not a bot" errors

### Common issues

**"Sign in to confirm you're not a bot" errors?**

Cloud providers (AWS, GCP, Azure, Render, Railway, …) get flagged by YouTube. See [Cookies Setup](./docs/COOKIES_SETUP.md).

**Quick fix using the login command:**

```
!login start    # opens a browser for Google login
!login status   # check current login & cookie status
!login logout   # clear the session (wipes cookies and profile data)
```

**Deploying to Render?**

Render can run Uta as a background worker, but its network blocks inbound UDP — Discord voice will not connect, so music playback won't work there. Use a VPS (or any host that allows UDP) if you need voice.

## Credits

Uta is derived from [Rawon](https://github.com/stegripe/rawon) by [Stegripe Development](https://stegripe.org), used under CC BY-NC-ND 4.0. All original translators credited upstream.

## License

[CC BY-NC-ND 4.0](./LICENSE) — attribution required, non-commercial, no derivatives.

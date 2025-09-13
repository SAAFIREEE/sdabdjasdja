# Community Bot (TypeScript + discord.js v14 + DisTube)

A scalable starter for a community Discord bot:

- Music embeds & queue (YouTube search) with DisTube + yt-dlp + FFmpeg
- AI image generation command stub
- Reaction roles via select menu
- Modal-based embed builder
- Modular slash-command architecture (scales to 400+ commands)
- SQLite via Prisma

## Prereqs
- Node.js 18+
- FFmpeg in PATH (`ffmpeg -version`)
- yt-dlp in PATH (`yt-dlp --version`)
- Discord bot token

## Setup
1. Copy `.env.example` to `.env` and fill values
2. Install deps: `pnpm i` (or `npm i`)
3. Generate Prisma client: `pnpm prisma:generate`
4. Migrate DB: `pnpm prisma:migrate`
5. Register slash commands (fast if GUILD_ID set): `pnpm register`
6. Run dev: `pnpm dev`

## Commands
- `/play <query>` — YouTube search or URL
- `/pause`, `/resume`, `/stop`, `/queue`
- `/imagine <prompt>` — AI image (provider stub)
- `/rolepanel` — create selection-based reaction roles
- `/embed create` — modal embed builder

## Notes
- Ensure you comply with YouTube ToS in your region.
- Consider Lavalink for larger scale music playback.
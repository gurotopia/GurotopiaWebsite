<div align="center">

# Gurotopia Website

Documentation and landing website for **Gurotopia**, an open-source Growtopia private server built from scratch in modern C++.

[Live Site](https://gurotopia.yoruakio.xyz) · [Gurotopia](https://github.com/gurotopia/gurotopia) · [Discord](https://discord.gg/zzWHgzaF7J)

</div>

## About

This project is the official website for Gurotopia. It contains the landing page, documentation, installation guides for Windows, macOS, and Linux, configuration reference, and FAQ.

The site is built with TanStack Start, React, Tailwind CSS, and Fumadocs, with smooth scrolling powered by Lenis and continuous squircle corners by Lisse. It is deployed on Cloudflare Workers.

## Setup

### Requirements

- [Bun](https://bun.sh/)
- [Git](https://git-scm.com/)

### Run locally

```bash
git clone https://github.com/YoruAkio/GurotopiaWebsite.git
cd GurotopiaWebsite
bun install
bun run dev
```

The site will be available at `http://localhost:3000`.

### Build and preview

```bash
bun run build
bun run preview
```

### Deploy

```bash
bun run deploy
```

Deployment uses [Wrangler](https://developers.cloudflare.com/workers/wrangler/) and requires a Cloudflare account.

## License

Released under the [MIT License](./LICENSE).

Copyright (c) 2026 Yoru Akio

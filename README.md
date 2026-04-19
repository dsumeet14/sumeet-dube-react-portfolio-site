# Sumeet Dube React Portfolio Site

Live site: https://sumeetdube.in

This repository contains my personal portfolio web app built with React and Vite, designed in an "Operational Dossier" style and deployed to my self-hosted infrastructure.

## Overview

This project showcases my:
- professional journey and technical experience
- case-study style project portfolio
- AI-powered interview simulation
- interactive browser games and experiments
- production mindset around reliability and deployment

## Core Features

- React SPA with route-based pages: Home, About, Projects, Experience, Interview, Arcade, Contact, and hidden Workspace
- Operational Dossier visual language with dark/light theme support
- Animated page transitions, guided UX tour, responsive mobile navigation, and accessibility-aware motion handling
- Project case files with filters and modal details
- Experience timeline and recommendation carousel
- Interactive Arcade section with playable browser games
- AI Interview chatbot with robust provider fallback

## AI Chatbot Fallback Architecture

The backend uses a waterfall fallback strategy to keep the chatbot available even when one provider fails or rate limits:

1. Groq (primary)
2. Gemini (secondary)
3. Cloudflare Workers AI (final fallback)

All providers use free API tiers/keys configured via environment variables. If one provider quota is exhausted or a request fails, the backend automatically moves to the next provider.

Backend route: `POST /api/interview`

## Tech Stack

Frontend:
- React 19
- React Router
- Vite
- Motion (Framer Motion package)

Backend (AI service):
- Node.js + Express
- CORS
- node-fetch

Deployment and infra:
- Self-hosted on Synology NAS
- Docker containers
- Synology Web Station (reverse proxy)
- Cloudflare Tunnel for public ingress
- SSL/TLS via Cloudflare

## Self-Hosting Notes

Production hosting is fully self-managed on NAS infrastructure, including:
- containerized services with Docker
- reverse proxy routing through Web Station
- secure public access via Cloudflare Tunnel
- HTTPS/SSL termination and secure external access

This project is intentionally not deployed on Vercel/Netlify/AWS.

## Public Repository Safety

This repository is configured for safe public sharing:
- `.env` files and API keys are ignored
- private NAS config files are ignored
- only code and public-safe assets are tracked

Ignored examples:
- `mysite-ai/.env`
- `nginx.conf`
- `mysite-ai/compose.yaml`

## Local Development

### 1) Frontend

```bash
npm install
npm run dev
```

### 2) AI backend

```bash
cd mysite-ai
npm install
cp .env.example .env
node server.js
```

Default backend port: `3000`

## Environment Variables

Create `mysite-ai/.env` from `mysite-ai/.env.example` and set:
- `GROQ_API_KEY`
- `GEMINI_API_KEY`
- `CF_ACCOUNT_ID`
- `CF_API_TOKEN`
- `PORT` (optional)

Never commit `.env` files or real API keys.

## License

This project is shared as a personal portfolio codebase.
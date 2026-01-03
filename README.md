# 🐷 WaisPH

WaisPH is a high-performance, edge-deployed savings coach tailored for the Filipino context. Built with Hono and Cloudflare D1, it uses behavioral psychology to automate "Ipon" decisions based on the Philippine payroll cycle.

## 🛠 Tech Stack

- **Engine:** Hono (Runs on Cloudflare Workers/Pages)
- **Database:** Cloudflare D1 (Serverless SQLite)
- **Styling:** Tailwind CSS (Neo-brutalist design)

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Initialize Local Database

```bash
# Apply schema and seed Filipino saving strategies
npx wrangler d1 execute alkansya-db --file=./schema.sql --local
```

### 3. Run Development Server

```bash
npm run dev
```

## 📡 Deployment & Infrastructure

### Generate Types

Sync your Cloudflare bindings with TypeScript:

```bash
npm run cf-typegen
```

### Usage with Hono

```typescript
// src/index.tsx
const app = new Hono<{ Bindings: CloudflareBindings }>();
```

### Production Deploy

```bash
npm run deploy
```

## 📂 Architecture Overview

- **Logic:** Strategy selection is dictated by the date (Payday vs. Petsa de Peligro).
- **Storage:** Transactional logs are stored in D1 for sub-100ms latency.
- **UI:** Server-side rendered (SSR) JSX for instant "Time to Interactive."

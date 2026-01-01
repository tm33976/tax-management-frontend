# Tax Management Frontend

## Live Demo

 **Live Demo:** https://tax-management-eight.vercel.app/

## Overview

This repository contains a **frontend-only Tax Management System** built with **Next.js (App Router)** and **TypeScript**. The application displays and manages tax-related data fetched from external mock APIs. There is **no backend included in this repository**.

This project is effectively a UI prototype / demo. All data persistence depends entirely on third-party mock endpoints.

## What This Project Actually Does

- Fetches tax and country data from external MockAPI endpoints
- Displays the data in a tabular UI
- Relies entirely on client-side rendering (`"use client"`)
- Uses modern React (React 19) with Next.js 16

There is **no authentication**, **no server-side logic**, and **no real database integration**.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **UI:** React 19
- **Styling:** Tailwind CSS
- **State Management:** React hooks (`useState`, `useEffect`)
- **Table Handling:** @tanstack/react-table
- **Icons:** lucide-react

## Project Structure

```
Tax-management/
├── app/                # Next.js app router
│   ├── layout.tsx
│   ├── page.tsx        # Main client-side page
│   └── globals.css
├── components/         # UI components (tables, UI primitives)
├── lib/                # Shared utilities
├── types/              # TypeScript types (Tax, Country, etc.)
├── public/             # Static assets
├── styles/             # Global styling
├── package.json
├── next.config.mjs
└── tsconfig.json
```
## Environment Variables

This project requires the following environment variables:

- `NEXT_PUBLIC_TAXES_API_URL`
- `NEXT_PUBLIC_COUNTRIES_API_URL`

These are **public client-side variables** and are not secrets.




## External Dependencies (Critical)

This application **will not function without internet access**. It depends on the following mock APIs:

- Taxes API: `https://685013d7e7c42cfd17974a33.mockapi.io/taxes`
- Countries API: `https://685013d7e7c42cfd17974a33.mockapi.io/countries`

If these endpoints are removed, rate-limited, or modified, the application will break.

## Installation

### Prerequisites

- Node.js 18+
- npm or pnpm

### Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

The app will be available at:

```
http://localhost:3000
```

## Build for Production

```bash
npm run build
npm run start
```

## 👨‍💻 Author

**Tushar Mishra**

---

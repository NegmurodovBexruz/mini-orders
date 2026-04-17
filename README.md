# Mini Orders Dashboard

## Overview
This project is a mini dashboard that integrates:
- RetailCRM (orders source)
- Supabase (database)
- Next.js (dashboard)
- Telegram Bot (notifications)

## Architecture
mock_orders.json → RetailCRM → Supabase → Dashboard + Telegram

## Features
- Import orders to RetailCRM
- Sync orders to Supabase
- Dashboard with charts
- Telegram alerts for large orders

## Setup

### 1. Install
npm install

### 2. Environment variables
Create `.env`:

RETAILCRM_BASE_URL=
RETAILCRM_API_KEY=
RETAILCRM_SITE=

NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=

### 3. Run

Import orders:
npm run import:retailcrm

Sync to Supabase:
npm run sync:supabase

Send Telegram alerts:
npm run notify:large-orders

Start dashboard:
npm run dev

## Issues I Faced

- Next.js server/client conflict with recharts → solved by separating client component
- Supabase RLS blocked data → fixed by disabling or using service role
- Duplicate orders in RetailCRM → fixed with unique externalId


## AI Usage

I used AI tools to:
- generate initial scripts
- debug API issues
- structure project architecture

## Result

- Working dashboard
- Telegram notification
- Full data pipeline

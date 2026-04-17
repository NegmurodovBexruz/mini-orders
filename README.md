# Mini Orders Dashboard

## Overview

This project is a full data pipeline and dashboard solution integrating:

* **RetailCRM** — as the source of orders
* **Supabase** — as the database layer
* **Next.js** — for the dashboard UI
* **Telegram Bot** — for real-time notifications

The system demonstrates end-to-end data flow from raw input to visualization and alerting.

---

## Architecture

```
mock_orders.json
        ↓
Import Script (RetailCRM API)
        ↓
RetailCRM
        ↓
Sync Script (RetailCRM → Supabase)
        ↓
Supabase Database
        ↓
Dashboard (Next.js) + Telegram Notifications
```

---

## Features

* Import mock orders into RetailCRM via API
* Synchronize orders from RetailCRM to Supabase
* Interactive dashboard with charts and metrics
* Telegram notifications for high-value orders
* Clean and modular project structure

---

## Tech Stack

* **Frontend:** Next.js (App Router)
* **Backend Scripts:** Node.js (TypeScript)
* **Database:** Supabase (PostgreSQL)
* **Charts:** Recharts
* **API Integration:** RetailCRM REST API
* **Notifications:** Telegram Bot API

---

## Setup Instructions

### 1. Install dependencies

```bash
npm install
```

---

### 2. Configure environment variables

Create `.env` file:

```
RETAILCRM_BASE_URL=
RETAILCRM_API_KEY=
RETAILCRM_SITE=

NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
```

---

### 3. Run the pipeline

#### Import orders to RetailCRM

```bash
npm run import:retailcrm
```

#### Sync orders to Supabase

```bash
npm run sync:supabase
```

#### Send Telegram notifications

```bash
npm run notify:large-orders
```

#### Start dashboard

```bash
npm run dev
```

---

## Dashboard

The dashboard displays:

* Total number of orders
* Total revenue
* Orders grouped by date
* Orders grouped by status
* Recent orders table

---

## Telegram Notifications

* Sends alerts for orders with amount **greater than 50,000**
* Marks notified orders to prevent duplicate alerts

---

## Challenges & Solutions

### 1. Duplicate orders in RetailCRM

**Issue:** API rejected orders with same `externalId`
**Solution:** Generated unique `externalId` using timestamp

---

### 2. Supabase table not found

**Issue:** Sync failed due to missing table
**Solution:** Created table using SQL schema

---

### 3. Recharts error in Next.js

**Issue:** Recharts does not work in server components
**Solution:** Moved charts to client component (`"use client"`)

---

### 4. Supabase returning empty data

**Issue:** Dashboard showed 0 orders
**Solution:** Fixed access by using proper key / adjusting RLS

## AI Usage

AI tools were used to:

* Generate initial integration scripts
* Debug API and environment issues
* Design system architecture
* Resolve frontend/backend conflicts
* Improve code structure and clarity

---

## Result

* Fully working data pipeline
* Real-time dashboard
* Telegram alert system
* Deployed production-ready application


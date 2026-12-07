# Crucible Solar Yield Companion

Customer Energy Yield & Lifecycle Companion for solar installers.

Post-install portal that shows customers (and the installer) actual vs modelled kWh, degradation trends, battery state-of-health, bill comparison context, proactive alerts, and a long-term warranty/service schedule. Most customers never track this themselves — installers who provide it build loyalty and recurring service revenue.

**Live demo ready for Vercel.** White-label the branding and data source for your company.

## What it does

- System selector across customer portfolio
- YTD yield vs modelled expectation
- Degradation percentage vs first-year baseline
- Battery health (when present)
- Next service due + remaining warranty
- Monthly expected vs actual chart
- Severity-coloured alerts (soiling, inverter fault, cleaning due, etc.)
- System details and notes on real monitoring integration

## Stack

- Next.js 14 (App Router) + React 18 + TypeScript
- Tailwind CSS
- Recharts
- Lucide icons
- Mock data (swap for real API)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy

### Vercel (recommended)

1. Push this repo (already under L-S-CAPITAL)
2. Import in Vercel → select the GitHub repo
3. Deploy. No env vars required for the demo.

Or use the Vercel CLI / dashboard.

## Next steps for production

- Replace `data/mockSystems.ts` with live data from Enphase Enlighten, SolarEdge Monitoring, Fronius Solar.web, SMA Sunny Portal, or a custom inverter gateway
- Add customer auth (Clerk, Supabase Auth, or installer-managed magic links)
- White-label logo, colours, and company name
- Add bill upload / comparison module
- Service scheduling and work-order generation
- Multi-tenant installer accounts

## License

Private / internal use by L-S-CAPITAL and partners. Not financial or engineering advice.

---

Built by Tobias Hall · L-S-CAPITAL · crucible.au

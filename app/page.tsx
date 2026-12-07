"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { AlertTriangle, Calendar, Sun, Zap, TrendingDown, Lightbulb, Cpu } from "lucide-react";
import { mockSystems, monthlyYield, System } from "@/data/mockSystems";

export default function Home() {
  const [selected, setSelected] = useState<System>(mockSystems[0]);

  const yieldRatio = (
    (selected.actualYtdKwh / selected.expectedAnnualKwh) *
    100
  ).toFixed(1);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Customer Yield & Lifecycle
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Actual vs modelled performance, degradation and service schedule.
          White-label for your installer brand.
        </p>
      </div>

      {/* System selector */}
      <div className="flex flex-wrap gap-2">
        {mockSystems.map((s) => (
          <button
            key={s.id}
            onClick={() => setSelected(s)}
            className={`rounded-lg border px-3 py-2 text-left text-sm transition ${
              selected.id === s.id
                ? "border-crucible-orange bg-crucible-orange/10 text-white"
                : "border-zinc-700 bg-zinc-900/50 text-zinc-300 hover:border-zinc-500"
            }`}
          >
            <div className="font-medium">{s.customer}</div>
            <div className="text-xs text-zinc-500">{s.sizeKw} kW</div>
          </button>
        ))}
      </div>

      {/* KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <KpiCard
          icon={<Sun className="h-5 w-5 text-crucible-amber" />}
          label="YTD Yield"
          value={`${selected.actualYtdKwh.toLocaleString()} kWh`}
          sub={`${yieldRatio}% of modelled`}
        />
        <KpiCard
          icon={<Zap className="h-5 w-5 text-crucible-orange" />}
          label="Degradation"
          value={`${selected.degradationPercent}%`}
          sub="modelled from Longi warranty"
        />
        <KpiCard
          icon={<Calendar className="h-5 w-5 text-blue-400" />}
          label="Next Service"
          value={selected.nextServiceDue}
          sub={`Warranty ${selected.warrantyYears} yrs`}
        />
      </div>

      {/* Chart */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4">
        <h2 className="mb-4 text-sm font-medium text-zinc-300">
          Monthly Yield — Expected vs Actual
        </h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyYield}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="month" stroke="#71717a" fontSize={12} />
              <YAxis stroke="#71717a" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#18181b",
                  border: "1px solid #3f3f46",
                  borderRadius: 8,
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="expected"
                stroke="#ffb020"
                strokeWidth={2}
                name="Modelled"
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="actual"
                stroke="#ff6b1a"
                strokeWidth={2}
                name="Actual"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Optimisation */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4">
        <h2 className="mb-4 flex items-center gap-2 text-sm font-medium text-zinc-300">
          <Lightbulb className="h-4 w-4 text-crucible-amber" />
          Optimisation Tips
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3">
            <div className="text-xs font-medium text-zinc-300">Production vs Consumption</div>
            <p className="mt-1 text-xs text-zinc-400">
              Lifetime production ~37.4–38.0 MWh vs consumption ~25.4 MWh (solar offset ~147%).
              Annual production ~9.5–10.1 MWh against ~5.8–6.6 MWh consumption.
              Strong surplus — most value comes from maximising self-consumption rather than export.
            </p>
          </div>
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3">
            <div className="text-xs font-medium text-zinc-300">Export value (off-peak / standard FiT)</div>
            <p className="mt-1 text-xs text-zinc-400">
              Net export ~12 MWh lifetime. At typical SEQ FiT of 3–5¢/kWh that is only ~$360–$600 total so far.
              Daytime export is low-value. Shift flexible loads (hot water, pool, EV, appliances) into solar hours to turn 3–5¢ export into 28¢ avoided import.
            </p>
          </div>
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3">
            <div className="text-xs font-medium text-zinc-300">Battery optimisation (hypothetical)</div>
            <p className="mt-1 text-xs text-zinc-400">
              A battery would store surplus daytime solar and discharge during peak (often 4–9 pm at ~40–48¢/kWh).
              Value of shifting 1 kWh from export (4¢) to peak avoidance (~45¢) ≈ 41¢.
              10 kWh usable daily shift ≈ $1,500/year potential. Grid-export arbitrage is rarely better than self-consumption in SEQ because FiTs are low and peak rates are high.
            </p>
          </div>
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3">
            <div className="text-xs font-medium text-zinc-300">Quick actions</div>
            <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-zinc-400">
              <li>Run high-draw appliances during solar production (10 am–3 pm).</li>
              <li>Check retailer for better FiT or time-of-use plans that reward evening use of stored solar.</li>
              <li>If adding a battery later, size for daily surplus and target peak-period discharge.</li>
              <li>Monitor Enphase for soiling or shading that reduces self-consumption windows.</li>
            </ul>
          </div>
        </div>
        <p className="mt-3 text-xs text-zinc-500">
          Figures derived from Enphase lifetime and annual screenshots. Rates approximate for Energex / SEQ Dec 2026 (flat ~28¢, peak higher on TOU, FiT 2–5¢).
        </p>
      </div>

      {/* Battery Algorithms */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4">
        <h2 className="mb-4 flex items-center gap-2 text-sm font-medium text-zinc-300">
          <Cpu className="h-4 w-4 text-blue-400" />
          Specific Battery Optimisation Algorithms
        </h2>
        <div className="space-y-3 text-xs text-zinc-400">
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3">
            <div className="font-medium text-zinc-300">1. Self-consumption maximisation (rule-based)</div>
            <p className="mt-1 font-mono text-[11px] leading-relaxed">
              IF solar_power > load_power AND SoC < 100% THEN charge = min(solar - load, max_charge)<br />
              ELSE IF load_power > solar_power AND SoC > min_SoC THEN discharge = min(load - solar, max_discharge)<br />
              ELSE idle
            </p>
            <p className="mt-1">Priority: avoid grid import. Best when surplus is high and no TOU differential.</p>
          </div>
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3">
            <div className="font-medium text-zinc-300">2. Time-of-use (TOU) peak arbitrage</div>
            <p className="mt-1 font-mono text-[11px] leading-relaxed">
              Peak window = 16:00–21:00 (configurable)<br />
              IF in_peak AND SoC > min_SoC THEN discharge to cover load (or export if allowed)<br />
              ELSE IF solar_surplus AND SoC < 100% THEN charge from solar<br />
              ELSE hold
            </p>
            <p className="mt-1">Value per kWh shifted ≈ peak_rate − FiT. Highest ROI for most SEQ residential sites.</p>
          </div>
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3">
            <div className="font-medium text-zinc-300">3. Price-threshold dispatch</div>
            <p className="mt-1 font-mono text-[11px] leading-relaxed">
              IF price < charge_threshold (e.g. 5¢) OR solar_surplus THEN charge<br />
              IF price > discharge_threshold (e.g. 35¢) THEN discharge<br />
              ELSE idle
            </p>
            <p className="mt-1">Works with spot or TOU pricing. Thresholds can be learned from historical spread.</p>
          </div>
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3">
            <div className="font-medium text-zinc-300">4. Peak shaving (demand limiting)</div>
            <p className="mt-1 font-mono text-[11px] leading-relaxed">
              demand_limit = target_kW<br />
              IF site_load > demand_limit AND SoC > min THEN discharge = site_load - demand_limit<br />
              ELSE charge from surplus
            </p>
            <p className="mt-1">Reduces demand charges. Most useful on commercial tariffs; limited for standard residential.</p>
          </div>
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3">
            <div className="font-medium text-zinc-300">5. Model Predictive Control (MPC) — rolling 24 h</div>
            <p className="mt-1 font-mono text-[11px] leading-relaxed">
              Forecast solar[0..23], load[0..23], price[0..23]<br />
              Minimise Σ cost_t subject to:<br />
              &nbsp;&nbsp;SoC[t+1] = SoC[t] + η·charge[t] - discharge[t]/η<br />
              &nbsp;&nbsp;0 ≤ charge,discharge ≤ power_limit<br />
              &nbsp;&nbsp;min_SoC ≤ SoC ≤ max_SoC<br />
              Solve as LP / MILP each hour, apply first step, repeat.
            </p>
            <p className="mt-1">Highest theoretical value. Requires reliable forecasts (e.g. from Enphase or weather API).</p>
          </div>
        </div>
        <p className="mt-3 text-xs text-zinc-500">
          For this high-surplus SEQ site, TOU arbitrage (2) or price-threshold (3) usually outperform pure self-consumption. MPC (5) is best when forecasts are available. All assume round-trip efficiency ~90% and min SoC 10–20%.
        </p>
      </div>

      {/* Panel Placement Optimisation */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4">
        <h2 className="mb-4 flex items-center gap-2 text-sm font-medium text-zinc-300">
          <Sun className="h-4 w-4 text-crucible-amber" />
          Panel Placement Optimisation — 7 Tarbet St, Kenmore
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 text-xs text-zinc-400">
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3">
            <div className="font-medium text-zinc-300">Site coordinates</div>
            <p className="mt-1">Approx. -27.514, 152.941 (7 Tarbet Street, Kenmore QLD 4069)</p>
          </div>
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3">
            <div className="font-medium text-zinc-300">Brisbane sun path</div>
            <p className="mt-1">Sun travels through the northern sky. Midday sun high in summer (~85°), lower in winter (~39°). Best fixed orientation: true north.</p>
          </div>
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3">
            <div className="font-medium text-zinc-300">Optimal fixed layout</div>
            <p className="mt-1">True north at ~26–28° tilt maximises annual kWh. North-east / north-west are within ~4–5%. East or west typically 12–15% less annual but better match for morning/afternoon loads.</p>
          </div>
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3">
            <div className="font-medium text-zinc-300">Practical tips for this roof</div>
            <ul className="mt-1 list-disc space-y-1 pl-4">
              <li>Prefer any north-facing roof plane for max annual yield.</li>
              <li>East-west split can raise self-consumption if usage is morning + evening.</li>
              <li>Avoid or minimise south-facing panels (often 25–35% lower annual output).</li>
              <li>Check for shading from trees or neighbouring roofs on the northern aspect.</li>
              <li>Typical roof pitch (20–30°) is already close to ideal for Brisbane.</li>
            </ul>
          </div>
        </div>
        <p className="mt-3 text-xs text-zinc-500">
          Based on Brisbane latitude (~27.5°S), Global Solar Atlas optimum tilt ~28°, and local orientation studies (north ≈ 100%, NE/NW ≈ 95–97%, E/W ≈ 85–88%). Your existing 6.37 kW system production is already strong relative to modelled expectations.
        </p>
      </div>

      {/* Degradation ROI Impact */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4">
        <h2 className="mb-4 flex items-center gap-2 text-sm font-medium text-zinc-300">
          <TrendingDown className="h-4 w-4 text-crucible-orange" />
          Degradation Impact on ROI (25-year) — This System
        </h2>
        <div className="grid gap-4 sm:grid-cols-3 mb-4">
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3">
            <div className="text-xs text-zinc-500">Lifetime energy lost</div>
            <div className="mt-1 text-lg font-semibold">~21,700 kWh</div>
            <div className="text-xs text-zinc-400">~9% less vs no degradation</div>
          </div>
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3">
            <div className="text-xs text-zinc-500">Lifetime value lost</div>
            <div className="mt-1 text-lg font-semibold">$3,300 – $3,900</div>
            <div className="text-xs text-zinc-400">at 15–18¢/kWh blended</div>
          </div>
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3">
            <div className="text-xs text-zinc-500">Avg annual impact</div>
            <div className="mt-1 text-lg font-semibold">~$130 – $156</div>
            <div className="text-xs text-zinc-400">~870 kWh/year less</div>
          </div>
        </div>
        <p className="text-xs text-zinc-500">
          Based on Longi LR4-72HPH-455M warranty curve (year 1 <2%, then 0.55%/yr → ≥84.8% at year 25).
          Brisbane 2026 rates: ~28¢ self-consumption, ~3–5¢ feed-in. Blended value assumes 40–50% self-consumption.
          Degradation lengthens typical 4–6 year payback by only a few months and reduces 25-year net benefit by ~8–10%.
        </p>
      </div>

      {/* Brand Comparison */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4">
        <h2 className="mb-4 text-sm font-medium text-zinc-300">
          Common Panel Brands — Degradation Comparison (Australian market)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-500">
                <th className="pb-2 pr-4 font-medium">Brand / Series</th>
                <th className="pb-2 pr-4 font-medium">Year 1</th>
                <th className="pb-2 pr-4 font-medium">Then /yr</th>
                <th className="pb-2 pr-4 font-medium">Year 25</th>
                <th className="pb-2 font-medium">Notes</th>
              </tr>
            </thead>
            <tbody className="text-zinc-300">
              <tr className="border-b border-zinc-800/50">
                <td className="py-2 pr-4">Longi LR4-72HPH (this system)</td>
                <td className="py-2 pr-4"><2%</td>
                <td className="py-2 pr-4">0.55%</td>
                <td className="py-2 pr-4">≥84.8%</td>
                <td className="py-2">Mono PERC Hi-MO 4m</td>
              </tr>
              <tr className="border-b border-zinc-800/50">
                <td className="py-2 pr-4">Jinko Tiger Neo (N-type)</td>
                <td className="py-2 pr-4">1%</td>
                <td className="py-2 pr-4">0.40%</td>
                <td className="py-2 pr-4">~89.4%</td>
                <td className="py-2">30-yr power warranty on many models</td>
              </tr>
              <tr className="border-b border-zinc-800/50">
                <td className="py-2 pr-4">Trina Vertex S+ (N-type)</td>
                <td className="py-2 pr-4">1%</td>
                <td className="py-2 pr-4">0.40%</td>
                <td className="py-2 pr-4">~89.4%</td>
                <td className="py-2">Very common in AU residential</td>
              </tr>
              <tr className="border-b border-zinc-800/50">
                <td className="py-2 pr-4">Canadian Solar TOPHiKu6</td>
                <td className="py-2 pr-4">1%</td>
                <td className="py-2 pr-4">0.40%</td>
                <td className="py-2 pr-4">~89.4%</td>
                <td className="py-2">N-type TOPCon</td>
              </tr>
              <tr className="border-b border-zinc-800/50">
                <td className="py-2 pr-4">JA Solar DeepBlue 4.0</td>
                <td className="py-2 pr-4">1%</td>
                <td className="py-2 pr-4">0.40%</td>
                <td className="py-2 pr-4">~89.4%</td>
                <td className="py-2">N-type</td>
              </tr>
              <tr className="border-b border-zinc-800/50">
                <td className="py-2 pr-4">Qcells Q.TRON</td>
                <td className="py-2 pr-4">1.5%</td>
                <td className="py-2 pr-4">0.33%</td>
                <td className="py-2 pr-4">~90.6%</td>
                <td className="py-2">N-type, strong product warranty</td>
              </tr>
              <tr className="border-b border-zinc-800/50">
                <td className="py-2 pr-4">REC Alpha Pure-RX</td>
                <td className="py-2 pr-4">~0.5–1%</td>
                <td className="py-2 pr-4">0.25%</td>
                <td className="py-2 pr-4">≥92%</td>
                <td className="py-2">Premium HJT, lowest degradation</td>
              </tr>
              <tr>
                <td className="py-2 pr-4">Maxeon / SunPower (IBC)</td>
                <td className="py-2 pr-4">~2%</td>
                <td className="py-2 pr-4">0.25%</td>
                <td className="py-2 pr-4">≥92%</td>
                <td className="py-2">Up to 40-yr warranty on some models</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-zinc-500">
          Typical current N-type TOPCon lines (Jinko, Trina, Canadian, JA) warrant ~1% year 1 then 0.4%/yr.
          Premium HJT/IBC (REC, Maxeon) warrant ~0.25%/yr. Older P-type PERC (like this Longi) is usually ~2% then 0.55%.
          Real-world field rates are often better than the warranty floor. Sources: manufacturer warranties, SolarQuotes, NREL field studies.
        </p>
      </div>

      {/* Alerts + Details */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-medium text-zinc-300">
            <AlertTriangle className="h-4 w-4 text-crucible-orange" />
            Active Alerts
          </h2>
          {selected.alerts.length === 0 ? (
            <p className="text-sm text-zinc-500">No active alerts.</p>
          ) : (
            <ul className="space-y-2">
              {selected.alerts.map((a) => (
                <li
                  key={a.id}
                  className={`rounded-lg border px-3 py-2 text-sm ${
                    a.severity === "critical"
                      ? "border-red-800 bg-red-950/40 text-red-200"
                      : a.severity === "warning"
                      ? "border-amber-800 bg-amber-950/40 text-amber-200"
                      : "border-zinc-700 bg-zinc-900/40 text-zinc-300"
                  }`}
                >
                  <div>{a.message}</div>
                  <div className="mt-1 text-xs opacity-70">{a.date}</div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4">
          <h2 className="mb-3 text-sm font-medium text-zinc-300">
            System Details
          </h2>
          <dl className="space-y-2 text-sm">
            <Row label="Address" value={selected.address} />
            <Row label="Installed" value={selected.installDate} />
            <Row label="Inverter" value={selected.inverter} />
            <Row label="Last service" value={selected.lastService} />
            <Row
              label="Warranty remaining"
              value={`${
                selected.warrantyYears -
                Math.floor(
                  (Date.now() - new Date(selected.installDate).getTime()) /
                    (365.25 * 24 * 3600 * 1000)
                )
              } years`}
            />
          </dl>
          {selected.notes && (
            <p className="mt-4 text-xs text-zinc-400">{selected.notes}</p>
          )}
          <p className="mt-4 text-xs text-zinc-500">
            Connect real monitoring (Enphase, SolarEdge, Fronius, SMA) via API
            keys or OAuth in production.
          </p>
        </div>
      </div>
    </div>
  );
}

function KpiCard({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4">
      <div className="flex items-center gap-2 text-zinc-400">
        {icon}
        <span className="text-xs uppercase tracking-wider">{label}</span>
      </div>
      <div className="mt-2 text-xl font-semibold">{value}</div>
      <div className="mt-1 text-xs text-zinc-500">{sub}</div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-zinc-500">{label}</dt>
      <dd className="text-right">{value}</dd>
    </div>
  );
}

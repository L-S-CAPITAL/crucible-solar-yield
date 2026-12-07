export interface System {
  id: string;
  customer: string;
  address: string;
  installDate: string;
  sizeKw: number;
  inverter: string;
  expectedAnnualKwh: number;
  actualYtdKwh: number;
  degradationPercent: number;
  lastService: string;
  nextServiceDue: string;
  warrantyYears: number;
  alerts: Alert[];
  notes?: string;
}

export interface Alert {
  id: string;
  severity: "info" | "warning" | "critical";
  message: string;
  date: string;
}

// Longi LR4-72HPH-455M (Hi-MO 4m mono PERC) public warranty degradation:
// First year <2%, then 0.55% per year. Guaranteed ≥84.8% at year 25.
// System installed 7 Dec 2022 → ~4 years old as of Dec 2026.
// Modelled cumulative degradation ≈ 2% + 3 × 0.55% = 3.65%.

export const mockSystems: System[] = [
  {
    id: "SYS-KENMORE",
    customer: "Tarbet Street Residence",
    address: "7 Tarbet Street, Kenmore QLD 4069",
    installDate: "2022-12-07",
    sizeKw: 6.37,
    inverter: "14 × Enphase IQ7A",
    expectedAnnualKwh: 9500,
    actualYtdKwh: 8300,
    degradationPercent: 3.65,
    lastService: "None listed",
    nextServiceDue: "None listed",
    warrantyYears: 25,
    notes:
      "Longi LR4-72HPH-455M panels. Lifetime production ~37.4–38.0 MWh (2022–2026). Annuals: 2023 ~10.1 MWh, 2024 ~9.5 MWh, 2025 9.5 MWh, 2026 YTD 8.3 MWh. Enphase Site ID 3741644. Installed by Positronic Solar.",
    alerts: [
      {
        id: "a1",
        severity: "info",
        message:
          "Degradation modelled from Longi public warranty: <2% year 1, then 0.55%/yr → ~3.65% at year 4",
        date: "2026-12-07",
      },
    ],
  },
];

export const monthlyYield = [
  { month: "Jan", expected: 950, actual: 860 },
  { month: "Feb", expected: 820, actual: 740 },
  { month: "Mar", expected: 760, actual: 720 },
  { month: "Apr", expected: 680, actual: 760 },
  { month: "May", expected: 620, actual: 590 },
  { month: "Jun", expected: 580, actual: 590 },
  { month: "Jul", expected: 620, actual: 700 },
  { month: "Aug", expected: 700, actual: 750 },
  { month: "Sep", expected: 780, actual: 820 },
  { month: "Oct", expected: 860, actual: 700 },
  { month: "Nov", expected: 920, actual: 800 },
  { month: "Dec", expected: 960, actual: 220 },
];

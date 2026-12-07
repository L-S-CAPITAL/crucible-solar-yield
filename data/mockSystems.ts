export interface System {
  id: string;
  customer: string;
  address: string;
  installDate: string;
  sizeKw: number;
  inverter: string;
  batteryKwh?: number;
  expectedAnnualKwh: number;
  actualYtdKwh: number;
  degradationPercent: number;
  batteryHealthPercent?: number;
  lastService: string;
  nextServiceDue: string;
  warrantyYears: number;
  alerts: Alert[];
}

export interface Alert {
  id: string;
  severity: "info" | "warning" | "critical";
  message: string;
  date: string;
}

export const mockSystems: System[] = [
  {
    id: "SYS-001",
    customer: "Mitchell Residence",
    address: "42 River Rd, Indooroopilly QLD",
    installDate: "2023-03-15",
    sizeKw: 8.2,
    inverter: "Fronius Primo 8.2",
    batteryKwh: 10,
    expectedAnnualKwh: 11200,
    actualYtdKwh: 10450,
    degradationPercent: 1.8,
    batteryHealthPercent: 97,
    lastService: "2025-11-02",
    nextServiceDue: "2026-05-02",
    warrantyYears: 25,
    alerts: [
      {
        id: "a1",
        severity: "warning",
        message: "Yield 6.7% below modelled YTD — possible soiling or shading",
        date: "2026-12-01",
      },
    ],
  },
  {
    id: "SYS-002",
    customer: "Chen Family",
    address: "18 Maple St, Toowong QLD",
    installDate: "2024-08-20",
    sizeKw: 6.6,
    inverter: "SolarEdge SE6000",
    batteryKwh: 13.5,
    expectedAnnualKwh: 8900,
    actualYtdKwh: 9200,
    degradationPercent: 0.4,
    batteryHealthPercent: 99,
    lastService: "2026-02-10",
    nextServiceDue: "2026-08-10",
    warrantyYears: 25,
    alerts: [],
  },
  {
    id: "SYS-003",
    customer: "Patel Commercial",
    address: "7 Industrial Ave, Wacol QLD",
    installDate: "2022-11-05",
    sizeKw: 15.0,
    inverter: "SMA Sunny Tripower 15",
    expectedAnnualKwh: 19800,
    actualYtdKwh: 17200,
    degradationPercent: 3.1,
    lastService: "2025-06-18",
    nextServiceDue: "2026-06-18",
    warrantyYears: 20,
    alerts: [
      {
        id: "a2",
        severity: "critical",
        message: "Inverter fault code 103 — efficiency drop detected",
        date: "2026-11-28",
      },
      {
        id: "a3",
        severity: "info",
        message: "Annual clean due — schedule before wet season",
        date: "2026-11-15",
      },
    ],
  },
];

export const monthlyYield = [
  { month: "Jan", expected: 980, actual: 920 },
  { month: "Feb", expected: 890, actual: 850 },
  { month: "Mar", expected: 820, actual: 790 },
  { month: "Apr", expected: 740, actual: 710 },
  { month: "May", expected: 680, actual: 650 },
  { month: "Jun", expected: 620, actual: 590 },
  { month: "Jul", expected: 650, actual: 610 },
  { month: "Aug", expected: 720, actual: 700 },
  { month: "Sep", expected: 810, actual: 780 },
  { month: "Oct", expected: 920, actual: 880 },
  { month: "Nov", expected: 1010, actual: 960 },
  { month: "Dec", expected: 1050, actual: 990 },
];

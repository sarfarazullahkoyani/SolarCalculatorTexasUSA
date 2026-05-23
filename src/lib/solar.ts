export type CityTier = "premium" | "mid" | "value";

export interface City {
  name: string;
  util: string;
  rate: number;    // $/kWh
  permit: number;  // $ flat fee estimate
  labor: number;   // multiplier vs base
  tier: CityTier;
  sunHours: number; // peak sun hours/day
}

export const cities: City[] = [
  // ─── Premium ──────────────────────────────────────────────────────────────
  { name: "Austin",         util: "AUS",    rate: 0.127, permit: 250, labor: 1.05, tier: "premium", sunHours: 5.3 },
  { name: "Houston",        util: "Reliant", rate: 0.132, permit: 230, labor: 1.03, tier: "premium", sunHours: 5.1 },
  { name: "Dallas",         util: "Oncor",  rate: 0.128, permit: 240, labor: 1.04, tier: "premium", sunHours: 5.2 },
  { name: "San Antonio",    util: "CPS",    rate: 0.118, permit: 220, labor: 1.00, tier: "premium", sunHours: 5.5 },
  { name: "Fort Worth",     util: "Oncor",  rate: 0.128, permit: 235, labor: 1.02, tier: "premium", sunHours: 5.2 },
  { name: "El Paso",        util: "EPE",    rate: 0.113, permit: 200, labor: 0.96, tier: "premium", sunHours: 6.2 },
  { name: "Plano",          util: "Oncor",  rate: 0.128, permit: 230, labor: 1.06, tier: "premium", sunHours: 5.2 },
  { name: "Irving",         util: "Oncor",  rate: 0.128, permit: 225, labor: 1.03, tier: "premium", sunHours: 5.2 },
  { name: "Frisco",         util: "Oncor",  rate: 0.128, permit: 245, labor: 1.08, tier: "premium", sunHours: 5.2 },
  { name: "McKinney",       util: "Oncor",  rate: 0.128, permit: 240, labor: 1.06, tier: "premium", sunHours: 5.2 },

  // ─── Mid ──────────────────────────────────────────────────────────────────
  { name: "Arlington",      util: "Oncor",  rate: 0.128, permit: 220, labor: 0.98, tier: "mid", sunHours: 5.2 },
  { name: "Corpus Christi", util: "AEP",    rate: 0.124, permit: 205, labor: 0.95, tier: "mid", sunHours: 5.7 },
  { name: "Lubbock",        util: "LPL",    rate: 0.112, permit: 195, labor: 0.93, tier: "mid", sunHours: 6.0 },
  { name: "Laredo",         util: "AEP",    rate: 0.124, permit: 190, labor: 0.91, tier: "mid", sunHours: 5.8 },
  { name: "Garland",        util: "Oncor",  rate: 0.128, permit: 215, labor: 0.97, tier: "mid", sunHours: 5.2 },
  { name: "Amarillo",       util: "SPS",    rate: 0.110, permit: 185, labor: 0.92, tier: "mid", sunHours: 6.1 },
  { name: "Grand Prairie",  util: "Oncor",  rate: 0.128, permit: 215, labor: 0.97, tier: "mid", sunHours: 5.2 },
  { name: "Brownsville",    util: "AEP",    rate: 0.124, permit: 190, labor: 0.90, tier: "mid", sunHours: 5.9 },
  { name: "Pasadena",       util: "Reliant", rate: 0.132, permit: 210, labor: 0.96, tier: "mid", sunHours: 5.1 },
  { name: "Killeen",        util: "TNMP",   rate: 0.120, permit: 195, labor: 0.92, tier: "mid", sunHours: 5.4 },

  // ─── Value ────────────────────────────────────────────────────────────────
  { name: "Waco",           util: "TNMP",   rate: 0.120, permit: 180, labor: 0.89, tier: "value", sunHours: 5.3 },
  { name: "Denton",         util: "DCEC",   rate: 0.115, permit: 185, labor: 0.91, tier: "value", sunHours: 5.2 },
  { name: "Midland",        util: "AEP",    rate: 0.124, permit: 185, labor: 0.90, tier: "value", sunHours: 6.2 },
  { name: "Odessa",         util: "AEP",    rate: 0.124, permit: 180, labor: 0.88, tier: "value", sunHours: 6.2 },
  { name: "Abilene",        util: "AEP",    rate: 0.124, permit: 175, labor: 0.87, tier: "value", sunHours: 6.0 },
  { name: "Beaumont",       util: "Entergy", rate: 0.118, permit: 180, labor: 0.89, tier: "value", sunHours: 4.9 },
  { name: "Round Rock",     util: "AUS",    rate: 0.127, permit: 200, labor: 0.97, tier: "value", sunHours: 5.3 },
  { name: "Richardson",     util: "Oncor",  rate: 0.128, permit: 210, labor: 0.98, tier: "value", sunHours: 5.2 },
  { name: "Pearland",       util: "Reliant", rate: 0.132, permit: 195, labor: 0.94, tier: "value", sunHours: 5.1 },
  { name: "Tyler",          util: "TNMP",   rate: 0.120, permit: 175, labor: 0.88, tier: "value", sunHours: 5.0 },
];

export const utilNames: Record<string, string> = {
  AUS:     "Austin Energy",
  Reliant: "Reliant / NRG",
  Oncor:   "Oncor Electric",
  CPS:     "CPS Energy (SA)",
  EPE:     "El Paso Electric",
  AEP:     "AEP Texas",
  LPL:     "Lubbock Power & Light",
  SPS:     "Southwestern PS",
  TNMP:    "Texas NM Power",
  DCEC:    "Denton County EC",
  Entergy: "Entergy Texas",
};

export const propMult: Record<string, number> = {
  single:     1.00,
  condo:      1.12,
  multi:      1.18,
  commercial: 0.92,
};

export const roofMult: Record<string, number> = {
  comp:  1.00,
  tile:  1.15,
  flat:  1.05,
  metal: 0.95,
  slate: 1.20,
};

export const tierMult: Record<CityTier, number> = {
  premium: 1.10,
  mid:     1.00,
  value:   0.92,
};

// Texas base price per watt 2026 (slightly lower than CA)
export const BASE_PPW = 3.05;

export interface CalcResult {
  city: string;
  util: string;
  systemKw: number;
  ppw: string;
  costLow: number;
  costHigh: number;
  netLow: number;
  netHigh: number;
  itc: number;
  seer?: number;
  permitFee: number;
  bill: number;
  newBill: number;
  monthlySavings: number;
  payback: number;
  lifetimeSavings: number;
  co2Annual: number;
  annualOutput: number;
  monthlyKwh: number;
}

export function compute(
  cityName: string,
  bill: number,
  prop: string | null,
  roof: string | null
): CalcResult | null {
  const city = cities.find((c) => c.name === cityName);
  if (!city) return null;

  const monthlyKwh = bill / city.rate;
  const rawKw = (monthlyKwh / (city.sunHours * 30)) * 1.15;
  const systemKw = parseFloat(Math.max(2, Math.min(20, rawKw)).toFixed(2));

  const pm = prop ? (propMult[prop] ?? 1) : 1;
  const rm = roof ? (roofMult[roof] ?? 1) : 1;
  const tm = tierMult[city.tier];
  const ppw = BASE_PPW * tm * pm * rm * city.labor;

  const rawCostLow  = systemKw * 1000 * ppw * 0.92;
  const rawCostHigh = systemKw * 1000 * ppw * 1.08;
  const costLow  = rawCostLow  + city.permit;
  const costHigh = rawCostHigh + city.permit;

  const itcLow  = costLow  * 0.30;
  const itcHigh = costHigh * 0.30;

  // Texas SEER rebate (some utilities offer $0.06/kWh up to $2500)
  const seer = city.util === "AUS" ? 500 : city.util === "CPS" ? 400 : 0;

  const netLow  = costLow  - itcLow  - seer;
  const netHigh = costHigh - itcHigh - seer;

  const annualOutput   = systemKw * city.sunHours * 365 * 0.80;
  const monthlySavings = Math.min(bill * 0.85, (annualOutput * city.rate) / 12);
  const newBill        = Math.max(10, bill - monthlySavings);
  const payback        = parseFloat(
    (((netLow + netHigh) / 2) / (monthlySavings * 12)).toFixed(1)
  );
  const lifetimeSavings = Math.round(monthlySavings * 12 * 25 * 1.035);
  // TX grid: 0.450 kg CO2/kWh (coal-heavy ERCOT)
  const co2Annual = Math.round(((annualOutput * 0.45) / 1000) * 10) / 10;

  return {
    city: city.name,
    util: utilNames[city.util] ?? city.util,
    systemKw,
    ppw: ppw.toFixed(2),
    costLow:  Math.round(costLow  / 100) * 100,
    costHigh: Math.round(costHigh / 100) * 100,
    netLow:   Math.round(netLow   / 100) * 100,
    netHigh:  Math.round(netHigh  / 100) * 100,
    itc:      Math.round(((itcLow + itcHigh) / 2) / 100) * 100,
    seer,
    permitFee: city.permit,
    bill,
    newBill:       Math.round(newBill),
    monthlySavings: Math.round(monthlySavings),
    payback,
    lifetimeSavings,
    co2Annual,
    annualOutput:  Math.round(annualOutput),
    monthlyKwh:    Math.round(monthlyKwh),
  };
}

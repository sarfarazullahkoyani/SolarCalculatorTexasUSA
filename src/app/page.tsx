"use client";

import { useState, useCallback } from "react";
import { cities, utilNames, compute, CalcResult } from "@/lib/solar";

/* ─── tiny helpers ───────────────────────────────────────────────────────── */
function fmt(n: number) {
  return "$" + Math.round(n).toLocaleString();
}

/* ─── sub-components ─────────────────────────────────────────────────────── */

function StepCard({
  num,
  done,
  title,
  subtitle,
  children,
  visible,
}: {
  num: number;
  done: boolean;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  visible: boolean;
}) {
  if (!visible) return null;
  return (
    <div
      style={{
        background: "var(--white)",
        border: "1px solid var(--gray-200)",
        borderRadius: "var(--radius-lg)",
        marginBottom: 14,
        overflow: "hidden",
        boxShadow: "var(--shadow)",
        animation: "fadeUp 0.4s ease both",
      }}
    >
      <div
        style={{
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          gap: 12,
          borderBottom: "1px solid var(--gray-100)",
        }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            background: done ? "var(--green)" : "var(--slate)",
            color: "white",
            fontSize: 12,
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {done ? "✓" : num}
        </div>
        <div>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: "var(--slate)" }}>{title}</h3>
          <p style={{ fontSize: 11, color: "var(--gray-400)", fontWeight: 400 }}>{subtitle}</p>
        </div>
      </div>
      <div style={{ padding: 20 }}>{children}</div>
    </div>
  );
}

/* ─── Step 1: City picker ─────────────────────────────────────────────────── */
function CityPicker({
  selected,
  onSelect,
}: {
  selected: string | null;
  onSelect: (name: string) => void;
}) {
  const [filter, setFilter] = useState("");
  const filtered = filter
    ? cities.filter((c) => c.name.toLowerCase().includes(filter.toLowerCase()))
    : cities;

  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          background: "var(--gray-50)",
          border: "1.5px solid var(--gray-200)",
          borderRadius: 8,
          padding: "10px 14px",
          marginBottom: 14,
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
            stroke="#94A3B8"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <input
          type="text"
          placeholder="Search city..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{
            border: "none",
            background: "none",
            fontFamily: "Sora, sans-serif",
            fontSize: 13,
            color: "var(--slate)",
            width: "100%",
            outline: "none",
          }}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(148px, 1fr))",
          gap: 8,
          maxHeight: 280,
          overflowY: "auto",
          paddingRight: 4,
        }}
      >
        {filtered.map((city) => {
          const isSel = selected === city.name;
          return (
            <div
              key={city.name}
              onClick={() => onSelect(city.name)}
              style={{
                background: isSel ? "var(--sky-light)" : "var(--white)",
                border: `1.5px solid ${isSel ? "var(--sky)" : "var(--gray-200)"}`,
                borderRadius: 8,
                padding: "10px 12px",
                cursor: "pointer",
                position: "relative",
                boxShadow: isSel ? "0 0 0 3px rgba(14,165,233,0.12)" : "none",
                transition: "all 0.18s",
              }}
            >
              {isSel && (
                <div
                  style={{
                    position: "absolute",
                    top: 6,
                    right: 6,
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    background: "var(--sky)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width="9" height="8" viewBox="0 0 10 8" fill="none">
                    <polyline points="1,4 3.5,7 9,1" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </div>
              )}
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "var(--slate)",
                  display: "block",
                  marginBottom: 2,
                }}
              >
                {city.name}
              </span>
              <span
                style={{
                  fontSize: 10,
                  color: "var(--gray-400)",
                  fontFamily: "DM Mono, monospace",
                }}
              >
                {utilNames[city.util]?.split(" ")[0]} · ${city.rate}/kWh
              </span>
            </div>
          );
        })}
      </div>
    </>
  );
}

/* ─── Step 2: Bill Slider ─────────────────────────────────────────────────── */
function BillSlider({ bill, onChange }: { bill: number; onChange: (v: number) => void }) {
  const pct = (((bill - 50) / (800 - 50)) * 100).toFixed(1);
  return (
    <>
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <div
          style={{
            fontFamily: "DM Mono, monospace",
            fontSize: "3rem",
            fontWeight: 500,
            color: "var(--slate)",
            lineHeight: 1,
            marginBottom: 4,
          }}
        >
          <span style={{ fontSize: "1.5rem", color: "var(--gray-400)" }}>$</span>
          {bill}
        </div>
        <div style={{ fontSize: 12, color: "var(--gray-400)" }}>monthly electricity bill</div>
      </div>
      <div style={{ padding: "0 4px" }}>
        <input
          type="range"
          min={50}
          max={800}
          step={10}
          value={bill}
          onChange={(e) => onChange(parseInt(e.target.value))}
          style={
            {
              WebkitAppearance: "none",
              width: "100%",
              height: 6,
              borderRadius: 3,
              background: `linear-gradient(to right, var(--sun) ${pct}%, var(--gray-200) ${pct}%)`,
              outline: "none",
              cursor: "pointer",
              marginBottom: 8,
            } as React.CSSProperties
          }
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 11,
            color: "var(--gray-400)",
            fontFamily: "DM Mono, monospace",
          }}
        >
          {["$50", "$200", "$400", "$600", "$800+"].map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      </div>
    </>
  );
}

/* ─── Step 3: Property type ───────────────────────────────────────────────── */
const PROPS = [
  { key: "single", icon: "🏠", label: "Single Family" },
  { key: "condo", icon: "🏢", label: "Condo / HOA" },
  { key: "multi", icon: "🏘️", label: "Multi-Family" },
  { key: "commercial", icon: "🏭", label: "Commercial" },
];

function PropPicker({ selected, onSelect }: { selected: string | null; onSelect: (k: string) => void }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {PROPS.map((p) => {
        const isSel = selected === p.key;
        return (
          <div
            key={p.key}
            onClick={() => onSelect(p.key)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              background: isSel ? "var(--sky)" : "var(--white)",
              border: `1.5px solid ${isSel ? "var(--sky)" : "var(--gray-200)"}`,
              borderRadius: 8,
              padding: "10px 16px",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 600,
              color: isSel ? "white" : "var(--gray-600)",
              boxShadow: isSel ? "0 2px 10px rgba(14,165,233,0.3)" : "none",
              transition: "all 0.18s",
            }}
          >
            <span style={{ fontSize: 16 }}>{p.icon}</span> {p.label}
          </div>
        );
      })}
    </div>
  );
}

/* ─── Step 4: Roof type ───────────────────────────────────────────────────── */
const ROOFS = [
  { key: "comp",  icon: "🏗️", name: "Comp Shingle", note: "Most common · Easy install" },
  { key: "tile",  icon: "🏛️", name: "Spanish Tile",  note: "Popular · +15% cost" },
  { key: "flat",  icon: "⬜", name: "Flat / TPO",    note: "Commercial & modern" },
  { key: "metal", icon: "🔩", name: "Metal",          note: "Easy install · -5% cost" },
  { key: "slate", icon: "🪨", name: "Slate / Concrete", note: "Premium · +20% cost" },
];

function RoofPicker({ selected, onSelect }: { selected: string | null; onSelect: (k: string) => void }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))",
        gap: 8,
      }}
    >
      {ROOFS.map((r) => {
        const isSel = selected === r.key;
        return (
          <div
            key={r.key}
            onClick={() => onSelect(r.key)}
            style={{
              background: isSel ? "var(--sky-light)" : "var(--white)",
              border: `1.5px solid ${isSel ? "var(--sky)" : "var(--gray-200)"}`,
              borderRadius: 10,
              padding: "14px 12px",
              cursor: "pointer",
              textAlign: "center",
              position: "relative",
              boxShadow: isSel ? "0 0 0 3px rgba(14,165,233,0.12)" : "none",
              transition: "all 0.18s",
            }}
          >
            {isSel && (
              <div
                style={{
                  position: "absolute",
                  top: 6,
                  right: 6,
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  background: "var(--sky)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="9" height="8" viewBox="0 0 10 8" fill="none">
                  <polyline points="1,4 3.5,7 9,1" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
            )}
            <span style={{ fontSize: 24, display: "block", marginBottom: 6 }}>{r.icon}</span>
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--slate)", marginBottom: 2 }}>{r.name}</div>
            <div style={{ fontSize: 10, color: "var(--gray-400)" }}>{r.note}</div>
          </div>
        );
      })}
    </div>
  );
}

/* ─── Result Card ─────────────────────────────────────────────────────────── */
function ResultCard({ r }: { r: CalcResult }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submitLead() {
    if (!name.trim() || !phone.trim()) {
      setError("Please enter your name and phone number.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          address,
          city: r.city,
          bill: r.bill,
          systemKw: r.systemKw,
          netCostLow: r.netLow,
          netCostHigh: r.netHigh,
        }),
      });
      if (!res.ok) throw new Error("Server error");
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const newBillPct = Math.max(5, Math.round((r.newBill / r.bill) * 100));

  const kpis = [
    { label: "Net After Incentives", val: fmt((r.netLow + r.netHigh) / 2), note: "avg estimate", color: "var(--sky-dark)" },
    { label: "Monthly Savings",      val: `${fmt(r.monthlySavings)}/mo`,    note: `${fmt(r.monthlySavings * 12)}/year`, color: "var(--green)" },
    { label: "Payback Period",       val: `${r.payback} yrs`,               note: "then pure savings", color: "var(--sun-dark)" },
    { label: "25-Year Savings",      val: fmt(r.lifetimeSavings),            note: "incl. rate escalation", color: "var(--green)" },
    { label: "Price per Watt",       val: `$${r.ppw}`,                      note: `${r.city} market rate`, color: "var(--slate)" },
    { label: "CO₂ Offset/Year",      val: `${r.co2Annual}T`,                note: "metric tons", color: "var(--green)" },
  ];

  return (
    <div
      style={{
        background: "var(--white)",
        border: "1px solid var(--gray-200)",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        boxShadow: "var(--shadow-md)",
        animation: "fadeUp 0.5s ease both",
      }}
    >
      {/* hero */}
      <div
        style={{
          background: "linear-gradient(135deg, var(--slate2) 0%, #0c2340 100%)",
          padding: 24,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -40,
            right: -40,
            width: 200,
            height: 200,
            background: "radial-gradient(circle, rgba(245,158,11,0.15), transparent 70%)",
          }}
        />
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            background: "rgba(245,158,11,0.15)",
            border: "1px solid rgba(245,158,11,0.3)",
            color: "var(--sun)",
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            padding: "4px 12px",
            borderRadius: 20,
            marginBottom: 14,
          }}
        >
          📍 {r.city}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div>
            <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "white", marginBottom: 3 }}>
              {r.systemKw} kW System · {r.util}
            </h2>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.55)" }}>
              {r.monthlyKwh.toLocaleString()} kWh/mo offset · {r.annualOutput.toLocaleString()} kWh/yr production
            </p>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", marginBottom: 3, fontWeight: 600 }}>
              Gross Installation Cost
            </div>
            <div style={{ fontFamily: "DM Mono, monospace", fontSize: "1.7rem", fontWeight: 500, color: "var(--sun)", lineHeight: 1 }}>
              {fmt(r.costLow)}–{fmt(r.costHigh)}
            </div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginTop: 3 }}>
              After incentives: {fmt(r.netLow)}–{fmt(r.netHigh)}
            </div>
          </div>
        </div>
      </div>

      {/* KPI grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", borderTop: "1px solid var(--gray-100)" }}>
        {kpis.map((k, i) => (
          <div
            key={i}
            style={{
              padding: "16px 18px",
              borderRight: (i + 1) % 3 !== 0 ? "1px solid var(--gray-100)" : "none",
              borderBottom: "1px solid var(--gray-100)",
            }}
          >
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: "var(--gray-400)", marginBottom: 5 }}>
              {k.label}
            </div>
            <div style={{ fontFamily: "DM Mono, monospace", fontSize: "1.2rem", fontWeight: 500, color: k.color, lineHeight: 1, marginBottom: 2 }}>
              {k.val}
            </div>
            <div style={{ fontSize: 10, color: "var(--gray-400)" }}>{k.note}</div>
          </div>
        ))}
      </div>

      {/* Bill comparison */}
      <div style={{ padding: 20, borderBottom: "1px solid var(--gray-100)" }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--gray-400)", marginBottom: 12 }}>
          Monthly Bill Comparison
        </div>
        {[
          { label: "Current Bill", val: fmt(r.bill),    pct: 100,       color: "linear-gradient(to right, #ef4444, #f97316)" },
          { label: "After Solar",  val: fmt(r.newBill), pct: newBillPct, color: "linear-gradient(to right, var(--green), #34d399)" },
        ].map((b) => (
          <div key={b.label} style={{ flex: 1, minWidth: 120, marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginBottom: 5 }}>
              <span style={{ color: "var(--gray-500)", fontWeight: 600 }}>{b.label}</span>
              <span style={{ fontFamily: "DM Mono, monospace", color: b.label === "Current Bill" ? "#EF4444" : "var(--green)" }}>{b.val}/mo</span>
            </div>
            <div style={{ height: 10, borderRadius: 5, background: "var(--gray-200)", overflow: "hidden" }}>
              <div style={{ height: "100%", borderRadius: 5, width: `${b.pct}%`, background: b.color, transition: "width 0.8s cubic-bezier(0.34,1.56,0.64,1)" }} />
            </div>
          </div>
        ))}
      </div>

      {/* Incentives */}
      <div style={{ padding: "16px 20px", background: "var(--gray-50)", borderBottom: "1px solid var(--gray-100)" }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--gray-400)", marginBottom: 10 }}>
          2026 Available Incentives — {r.city}
        </div>
        {[
          { name: "Federal Investment Tax Credit (ITC 30%)", val: `-${fmt(r.itc)}` },
          { name: "Texas Property Tax Exemption (solar)", val: "Tax exempt" },
          { name: "Net Metering / Buyback Program", val: "Ongoing savings" },
          ...(r.seer ? [{ name: "Utility Solar Rebate Program", val: `-${fmt(r.seer)}` }] : []),
          { name: `${r.util} Interconnection Permit`, val: `${fmt(r.permitFee)} est.` },
        ].map((inc) => (
          <div key={inc.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, marginBottom: 6 }}>
            <span style={{ color: "var(--gray-600)", display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ color: "var(--green)", fontWeight: 700 }}>✓</span> {inc.name}
            </span>
            <span style={{ fontFamily: "DM Mono, monospace", fontWeight: 600, color: "var(--green)" }}>{inc.val}</span>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 8, marginTop: 4, borderTop: "1px solid var(--gray-200)", fontSize: 13, fontWeight: 700 }}>
          <span>Total Incentives</span>
          <span style={{ fontFamily: "DM Mono, monospace", color: "var(--green)" }}>-{fmt(r.itc + (r.seer ?? 0))}</span>
        </div>
      </div>

      {/* Lead form */}
      <div style={{ padding: 20, background: "linear-gradient(135deg,#f0fdf9,#e0f2fe)", borderTop: "1px solid var(--gray-200)" }}>
        {submitted ? (
          <div style={{ textAlign: "center", padding: "12px 0" }}>
            <span style={{ fontSize: 40, display: "block", marginBottom: 12 }}>✅</span>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--slate)", marginBottom: 6 }}>You&apos;re on the list!</h3>
            <p style={{ fontSize: 13, color: "var(--gray-500)" }}>
              Up to 3 certified {r.city} solar installers will contact you within 24 hours.
            </p>
          </div>
        ) : (
          <>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--slate)", marginBottom: 4 }}>
              ☀️ Get 3 Free Quotes from {r.city} Certified Installers
            </div>
            <div style={{ fontSize: 12, color: "var(--gray-500)", marginBottom: 14 }}>
              Compare proposals from pre-vetted Texas solar contractors. Free, no obligation.
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
              {[
                { ph: "Full Name *",    val: name,    set: setName,    type: "text" },
                { ph: "Phone Number *", val: phone,   set: setPhone,   type: "tel" },
                { ph: "Email Address",  val: email,   set: setEmail,   type: "email" },
                { ph: "Home Address",   val: address, set: setAddress, type: "text" },
              ].map((f) => (
                <input
                  key={f.ph}
                  type={f.type}
                  placeholder={f.ph}
                  value={f.val}
                  onChange={(e) => f.set(e.target.value)}
                  style={{
                    border: "1.5px solid var(--gray-200)",
                    borderRadius: 8,
                    padding: "10px 14px",
                    fontFamily: "Sora, sans-serif",
                    fontSize: 13,
                    color: "var(--slate)",
                    background: "white",
                    outline: "none",
                    width: "100%",
                  }}
                />
              ))}
            </div>
            {error && <div style={{ color: "#ef4444", fontSize: 12, marginBottom: 8 }}>{error}</div>}
            <button
              onClick={submitLead}
              disabled={loading}
              style={{
                width: "100%",
                background: "linear-gradient(135deg, var(--sun-dark), var(--sun))",
                color: "white",
                border: "none",
                borderRadius: 8,
                padding: 13,
                fontFamily: "Sora, sans-serif",
                fontSize: 14,
                fontWeight: 700,
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.7 : 1,
                transition: "all 0.2s",
                letterSpacing: "0.3px",
              }}
            >
              {loading ? "Submitting..." : `Get My Free Solar Quotes for ${r.city} →`}
            </button>
            <div style={{ fontSize: 10, color: "var(--gray-400)", textAlign: "center", marginTop: 8, lineHeight: 1.5 }}>
              🔒 Your info is shared only with licensed Texas solar contractors.
            </div>
          </>
        )}
      </div>

      {/* Disclaimer */}
      <div style={{ padding: "12px 20px", background: "var(--gray-50)", fontSize: 10, color: "var(--gray-400)", lineHeight: 1.5, borderTop: "1px solid var(--gray-100)", fontStyle: "italic" }}>
        * Estimates based on 2026 Texas market data. System size calculated using city-specific peak sun hours. Prices include equipment, labor, permitting, and interconnection fees. Federal ITC subject to tax liability. Utility rates as listed. Always consult a licensed solar contractor for final sizing and pricing.
      </div>
    </div>
  );
}

/* ─── Main Page ───────────────────────────────────────────────────────────── */
export default function Home() {
  const [city, setCity]   = useState<string | null>(null);
  const [bill, setBill]   = useState(200);
  const [prop, setProp]   = useState<string | null>(null);
  const [roof, setRoof]   = useState<string | null>(null);

  const result = city ? compute(city, bill, prop, roof) : null;

  const handleCity = useCallback((name: string) => setCity(name), []);
  const handleProp = useCallback((k: string) => setProp(k), []);
  const handleRoof = useCallback((k: string) => setRoof(k), []);

  return (
    <>
      {/* Nav */}
      <nav
        style={{
          background: "var(--white)",
          borderBottom: "1px solid var(--gray-200)",
          padding: "0 24px",
          height: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky",
          top: 0,
          zIndex: 100,
          boxShadow: "0 1px 8px rgba(0,0,0,0.05)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 700, fontSize: 15 }}>
          <div
            style={{
              width: 32,
              height: 32,
              background: "linear-gradient(135deg,var(--sun-dark),var(--sun))",
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
            }}
          >
            ☀️
          </div>
          SolarCostTX
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--gray-500)", fontWeight: 500 }}>
          <div
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "var(--green)",
              animation: "pulse 2s infinite",
            }}
          />
          2026 Live Pricing · Texas
        </div>
      </nav>

      {/* Hero */}
      <div
        style={{
          background: "linear-gradient(160deg, var(--slate) 0%, var(--slate2) 50%, #0c2340 100%)",
          padding: "44px 24px 52px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -60,
            left: "50%",
            transform: "translateX(-50%)",
            width: 500,
            height: 300,
            background: "radial-gradient(ellipse, rgba(245,158,11,0.18) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <span style={{ fontSize: 40, marginBottom: 14, display: "block", animation: "floatSun 4s ease-in-out infinite" }}>☀️</span>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            background: "rgba(245,158,11,0.15)",
            border: "1px solid rgba(245,158,11,0.3)",
            color: "var(--sun)",
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: 2,
            textTransform: "uppercase",
            padding: "5px 14px",
            borderRadius: 20,
            marginBottom: 16,
          }}
        >
          ⚡ Free · Instant · No Registration
        </div>
        <h1
          style={{
            fontSize: "clamp(1.5rem, 4vw, 2.4rem)",
            fontWeight: 800,
            color: "var(--white)",
            lineHeight: 1.2,
            marginBottom: 10,
            letterSpacing: "-0.5px",
          }}
        >
          Texas Solar Cost Calculator
          <br />
          <span style={{ color: "var(--sun)" }}>2026 City-by-City Pricing</span>
        </h1>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, fontWeight: 300, maxWidth: 500, margin: "0 auto 24px", lineHeight: 1.6 }}>
          Get a precise solar installation estimate for your Texas city — including current federal, state, and utility incentives.
        </p>
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 8 }}>
          {[
            ["✓", "30% Federal ITC 2026"],
            ["✓", "Oncor, AEP & CPS rates"],
            ["✓", "Top 30 Texas cities"],
            ["✓", "Buyback program included"],
          ].map(([ci, text]) => (
            <div
              key={text}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "rgba(255,255,255,0.7)",
                fontSize: 11,
                fontWeight: 500,
                padding: "5px 12px",
                borderRadius: 20,
              }}
            >
              <span style={{ color: "var(--sun)" }}>{ci}</span> {text}
            </div>
          ))}
        </div>
      </div>

      {/* Main */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "28px 16px 80px" }}>
        <StepCard num={1} done={!!city} title="Select Your Texas City" subtitle="Pricing varies across Texas — utility rates, permit fees, and labor costs differ" visible={true}>
          <CityPicker selected={city} onSelect={handleCity} />
        </StepCard>

        <StepCard num={2} done={true} title="Your Average Monthly Electricity Bill" subtitle="This determines the system size you need to offset your usage" visible={!!city}>
          <BillSlider bill={bill} onChange={setBill} />
        </StepCard>

        <StepCard num={3} done={!!prop} title="Property Type" subtitle="Affects system size, permitting, and installation cost" visible={!!city}>
          <PropPicker selected={prop} onSelect={handleProp} />
        </StepCard>

        <StepCard num={4} done={!!roof} title="Roof Type" subtitle="Installation complexity and cost vary significantly by roof material" visible={!!city}>
          <RoofPicker selected={roof} onSelect={handleRoof} />
        </StepCard>

        {result ? (
          <ResultCard key={`${city}-${bill}-${prop}-${roof}`} r={result} />
        ) : (
          <div
            style={{
              textAlign: "center",
              padding: "40px 20px",
              color: "var(--gray-400)",
              fontSize: 13,
              border: "1.5px dashed var(--gray-200)",
              borderRadius: "var(--radius-lg)",
              marginTop: 14,
            }}
          >
            <span style={{ fontSize: 32, display: "block", marginBottom: 10, opacity: 0.4 }}>☀️</span>
            Complete the steps above to see your personalized solar estimate
          </div>
        )}
      </div>
    </>
  );
}

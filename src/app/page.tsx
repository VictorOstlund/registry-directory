"use client";

import { useState } from "react";
import { registries } from "@/data/registries";

const freeCount = registries.filter((r) => r.cost === "free").length;
const paidCount = registries.filter((r) => r.cost === "paid").length;

export default function Home() {
  const [search, setSearch] = useState("");

  const filtered = registries.filter((r) =>
    r.country.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div id="root-content">
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 20px 80px" }}>

        {/* Header */}
        <header style={{ marginBottom: 48 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <span style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "rgba(96,165,250,0.8)",
              background: "rgba(59,130,246,0.1)",
              border: "1px solid rgba(59,130,246,0.2)",
              padding: "4px 10px",
              borderRadius: 5,
            }}>
              Credit Research
            </span>
            <span style={{ color: "rgba(148,163,184,0.3)", fontSize: 12 }}>·</span>
            <span style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: "rgba(148,163,184,0.5)",
              letterSpacing: "0.06em",
            }}>
              EU Private Company Data
            </span>
          </div>

          <h1 style={{
            fontSize: "clamp(28px, 5vw, 48px)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            color: "#f8fafc",
            margin: "0 0 14px",
          }}>
            European Registry
            <br />
            <span style={{
              background: "linear-gradient(135deg, #60a5fa 0%, #818cf8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>Directory</span>
          </h1>

          <p style={{
            fontSize: 15,
            color: "rgba(148,163,184,0.75)",
            maxWidth: 520,
            lineHeight: 1.6,
            margin: "0 0 24px",
          }}>
            Official and free-access company registries across Europe.
            Source filings, accounts, and ownership data for private companies.
          </p>

          {/* Stats */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span className="stat-pill">
              <span style={{ color: "#94a3b8" }}>{registries.length}</span>
              registries
            </span>
            <span className="stat-pill">
              <span style={{ color: "#34d399" }}>{freeCount}</span>
              free
            </span>
            <span className="stat-pill">
              <span style={{ color: "#fbbf24" }}>{paidCount}</span>
              paid
            </span>
          </div>
        </header>

        {/* Divider */}
        <div className="divider" style={{ marginBottom: 32 }} />

        {/* Search */}
        <div style={{ position: "relative", maxWidth: 400, marginBottom: 36 }}>
          <svg
            style={{
              position: "absolute",
              left: 14,
              top: "50%",
              transform: "translateY(-50%)",
              color: "rgba(148,163,184,0.4)",
              pointerEvents: "none",
            }}
            width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Filter by country…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: 16,
        }}>
          {filtered.map((r) => (
            <a
              key={r.country}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`registry-card ${r.cost}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              {/* Top row: flag + country + badge */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <img
                    className="flag-img"
                    src={`https://flagcdn.com/w80/${r.code}.png`}
                    srcSet={`https://flagcdn.com/w160/${r.code}.png 2x`}
                    alt={`${r.country} flag`}
                    width={40}
                    height={27}
                  />
                  <div>
                    <div className="country-name">{r.country}</div>
                    <div className="registry-name">{r.name}</div>
                  </div>
                </div>
                <span className={`badge ${r.cost === "free" ? "badge-free" : "badge-paid"}`}>
                  {r.cost}
                </span>
              </div>

              {/* What */}
              <p className="what-text">{r.what}</p>

              {/* Open link */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span className="open-link">
                  Open Registry
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </span>
                <span style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "rgba(148,163,184,0.3)",
                  letterSpacing: "0.02em",
                  maxWidth: 120,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}>
                  {new URL(r.url).hostname}
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div style={{
            textAlign: "center",
            padding: "60px 0",
            color: "rgba(148,163,184,0.4)",
            fontFamily: "var(--font-mono)",
            fontSize: 13,
          }}>
            No registries found for &ldquo;{search}&rdquo;
          </div>
        )}

        {/* Footer */}
        <footer style={{
          marginTop: 64,
          paddingTop: 24,
          borderTop: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 8,
        }}>
          <span style={{
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            color: "rgba(148,163,184,0.35)",
            letterSpacing: "0.06em",
          }}>
            EU REGISTRY DIRECTORY
          </span>
          <span style={{
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            color: "rgba(148,163,184,0.25)",
          }}>
            For credit analysts
          </span>
        </footer>
      </div>
    </div>
  );
}

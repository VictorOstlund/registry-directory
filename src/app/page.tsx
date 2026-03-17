"use client";

import { useState, useEffect, useMemo } from "react";
import { registries, continentOrder, continentEmoji } from "@/data/registries";
import type { Continent } from "@/data/registries";

const countryCount = new Set(registries.map((r) => r.country)).size;
const continentCount = new Set(registries.map((r) => r.continent)).size;

export default function Home() {
  const [search, setSearch] = useState("");
  const [mode, setMode] = useState<"dark" | "light">("dark");
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      setMode("light");
      document.body.classList.add("light-mode");
    }
  }, []);

  useEffect(() => {
    document.body.classList.toggle("light-mode", mode === "light");
    localStorage.setItem("theme", mode);
  }, [mode]);

  const filtered = useMemo(
    () =>
      registries.filter((r) => {
        const q = search.toLowerCase();
        return (
          r.country.toLowerCase().includes(q) ||
          r.name.toLowerCase().includes(q) ||
          r.continent.toLowerCase().includes(q) ||
          r.what.toLowerCase().includes(q) ||
          (r.altName?.toLowerCase().includes(q) ?? false)
        );
      }),
    [search]
  );

  const grouped = useMemo(() => {
    const map = new Map<Continent, typeof registries>();
    for (const r of filtered) {
      const list = map.get(r.continent) || [];
      list.push(r);
      map.set(r.continent, list);
    }
    for (const [, list] of map) {
      list.sort((a, b) => a.country.localeCompare(b.country));
    }
    return map;
  }, [filtered]);

  const visibleContinents = continentOrder.filter((c) => grouped.has(c));
  const allCollapsed =
    visibleContinents.length > 0 && visibleContinents.every((c) => collapsed[c]);

  const toggleAll = () => {
    if (allCollapsed) {
      setCollapsed({});
    } else {
      const next: Record<string, boolean> = {};
      for (const c of visibleContinents) next[c] = true;
      setCollapsed(next);
    }
  };

  const light = mode === "light";

  return (
    <div id="root-content" className={light ? "light-mode" : ""}>
      <button
        onClick={() => setMode(mode === "dark" ? "light" : "dark")}
        aria-label="Toggle light/dark mode"
        style={{
          position: "fixed",
          top: 20,
          right: 20,
          zIndex: 100,
          background: light ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.08)",
          border: `1px solid ${light ? "rgba(0,0,0,0.12)" : "rgba(255,255,255,0.12)"}`,
          borderRadius: 10,
          padding: "8px 10px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "background 0.2s ease, border-color 0.2s ease",
          color: light ? "#1e293b" : "#e2e8f0",
        }}
      >
        {mode === "dark" ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        )}
      </button>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 20px 80px" }}>
        <header style={{ marginBottom: 48 }}>
          <h1
            style={{
              fontSize: "clamp(28px, 5vw, 48px)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              color: light ? "#0f172a" : "#f8fafc",
              margin: "0 0 14px",
            }}
          >
            Global Company
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #60a5fa 0%, #818cf8 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Registry Directory
            </span>
          </h1>

          <p
            style={{
              fontSize: 15,
              color: light ? "rgba(51,65,85,0.8)" : "rgba(148,163,184,0.75)",
              maxWidth: 580,
              lineHeight: 1.6,
              margin: "0 0 24px",
            }}
          >
            Official company registries worldwide, with Pappers International shown as an alternate source where available.
            Explore filings, ownership, and company data across {continentCount} continents.
          </p>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span className="stat-pill">
              <span style={{ color: "#94a3b8" }}>{countryCount}</span>
              countries
            </span>
            <span className="stat-pill">
              <span style={{ color: "#94a3b8" }}>{registries.length}</span>
              registries
            </span>
          </div>
        </header>

        <div className="divider" style={{ marginBottom: 32 }} />

        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 36, flexWrap: "wrap" }}>
          <div style={{ position: "relative", maxWidth: 400, flex: "1 1 300px" }}>
            <svg
              style={{
                position: "absolute",
                left: 14,
                top: "50%",
                transform: "translateY(-50%)",
                color: light ? "rgba(71,85,105,0.4)" : "rgba(148,163,184,0.4)",
                pointerEvents: "none",
              }}
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              className="search-input"
              placeholder="Filter by country, registry, continent, or Pappers…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            onClick={toggleAll}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "var(--font-mono)",
              fontSize: 12,
              color: light ? "rgba(71,85,105,0.6)" : "rgba(148,163,184,0.5)",
              padding: "6px 0",
              whiteSpace: "nowrap",
            }}
          >
            {allCollapsed ? "Expand all" : "Collapse all"}
          </button>
        </div>

        {visibleContinents.map((continent) => {
          const entries = grouped.get(continent)!;
          const isCollapsed = !!collapsed[continent];
          return (
            <section key={continent} style={{ marginBottom: 48 }}>
              <button
                onClick={() =>
                  setCollapsed((prev) => ({ ...prev, [continent]: !prev[continent] }))
                }
                className="continent-toggle"
                aria-expanded={!isCollapsed}
              >
                <div className="continent-header">
                  <span className="continent-label">
                    {continentEmoji[continent]} {continent}
                  </span>
                  <span className="continent-count">
                    {entries.length} {entries.length === 1 ? "registry" : "registries"}
                  </span>
                  <span
                    className="chevron"
                    style={{
                      display: "inline-block",
                      transition: "transform 0.2s ease",
                      transform: isCollapsed ? "rotate(-90deg)" : "rotate(0deg)",
                      fontSize: 14,
                      color: light ? "rgba(71,85,105,0.4)" : "rgba(148,163,184,0.35)",
                      marginLeft: 4,
                    }}
                  >
                    &#9660;
                  </span>
                </div>
              </button>

              <div
                className="continent-grid-wrapper"
                style={{
                  display: "grid",
                  gridTemplateRows: isCollapsed ? "0fr" : "1fr",
                  transition: "grid-template-rows 0.3s ease",
                }}
              >
                <div style={{ overflow: "hidden" }}>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                      gap: 16,
                    }}
                  >
                    {entries.map((r) => (
                      <div key={`${r.continent}-${r.country}-${r.name}`} className="registry-card">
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
                        </div>

                        <p className="what-text">{r.what}</p>

                        <div className="card-actions">
                          {r.altUrl && r.altName ? (
                            <a
                              href={r.altUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="action-link action-link-secondary"
                            >
                              <svg className="btn-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                              {r.altName}
                            </a>
                          ) : null}
                          <a
                            href={r.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="action-link action-link-primary"
                          >
                            <svg className="btn-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                            Main registry
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          );
        })}

        {filtered.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "60px 0",
              color: light ? "rgba(71,85,105,0.5)" : "rgba(148,163,184,0.4)",
              fontFamily: "var(--font-mono)",
              fontSize: 13,
            }}
          >
            No registries found for &ldquo;{search}&rdquo;
          </div>
        )}

        <footer
          style={{
            marginTop: 64,
            paddingTop: 24,
            borderTop: light ? "1px solid rgba(0,0,0,0.08)" : "1px solid rgba(255,255,255,0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: light ? "rgba(51,65,85,0.45)" : "rgba(148,163,184,0.35)",
              letterSpacing: "0.06em",
            }}
          >
            GLOBAL REGISTRY DIRECTORY
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: light ? "rgba(51,65,85,0.4)" : "rgba(148,163,184,0.3)",
            }}
          >
            Curated by Victor Ostlund
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: light ? "rgba(51,65,85,0.35)" : "rgba(148,163,184,0.25)",
            }}
          >
            Open source intelligence
          </span>
        </footer>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { registries } from "@/data/registries";

export default function Home() {
  const [search, setSearch] = useState("");

  const filtered = registries.filter((r) =>
    r.country.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          EU Company Registry Directory
        </h1>
        <p className="mt-3 text-slate-400 max-w-2xl mx-auto">
          Free and official company registries across Europe. Source filings,
          accounts, ownership, and financial data for private companies.
        </p>
      </div>

      <div className="max-w-md mx-auto mb-10">
        <input
          type="text"
          placeholder="Search by country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((r) => (
          <div
            key={r.country}
            className="rounded-xl border border-slate-700/50 bg-slate-800/60 p-5 flex flex-col gap-3 hover:border-slate-600 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{r.flag}</span>
                <div>
                  <p className="font-semibold leading-tight">{r.country}</p>
                  <p className="text-sm text-slate-400">{r.name}</p>
                </div>
              </div>
              <span
                className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  r.cost === "free"
                    ? "bg-emerald-500/15 text-emerald-400"
                    : "bg-amber-500/15 text-amber-400"
                }`}
              >
                {r.cost === "free" ? "Free" : "Paid"}
              </span>
            </div>

            <p className="text-sm text-slate-400 flex-1">{r.what}</p>

            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
            >
              Open Registry
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-slate-500 mt-8">
          No registries found for &ldquo;{search}&rdquo;
        </p>
      )}
    </main>
  );
}

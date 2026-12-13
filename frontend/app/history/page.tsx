"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getScanHistory, ScanSummary } from "@/src/services/api";
import { ShieldAlert, ShieldCheck, AlertTriangle, ArrowRight } from "lucide-react";

export default function HistoryPage() {
  const [scans, setScans] = useState<ScanSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getScanHistory()
      .then((data) => {
        setScans(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Could not load scan history. Make sure the backend is running.");
        setLoading(false);
      });
  }, []);

  const highRiskCount = scans.filter((s) => s.risk_level === "HIGH").length;
  const safeCount = scans.filter((s) => s.risk_level === "LOW").length;

  return (
    <div className="space-y-8 py-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white">Scan History</h1>
          <p className="mt-2 text-slate-400">
            Previously analyzed Android APKs and risk verdicts.
          </p>
        </div>

        <Link
          href="/upload"
          className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          New APK Scan
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
          <div className="text-xs uppercase tracking-wider text-slate-400">
            Total Scans
          </div>
          <div className="mt-2 text-3xl font-bold text-white">
            {scans.length}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
          <div className="text-xs uppercase tracking-wider text-slate-400">
            High Risk / Fake
          </div>
          <div className="mt-2 text-3xl font-bold text-red-400">
            {highRiskCount}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
          <div className="text-xs uppercase tracking-wider text-slate-400">
            Safe / Official
          </div>
          <div className="mt-2 text-3xl font-bold text-emerald-400">
            {safeCount}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="py-12 text-center text-slate-400">
          Loading scan history...
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-red-300">
          {error}
        </div>
      ) : scans.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-12 text-center">
          <p className="text-slate-400">No APKs have been scanned yet.</p>
          <Link
            href="/upload"
            className="mt-4 inline-block rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white"
          >
            Scan Your First APK
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {scans.map((scan) => {
            const isHigh = scan.risk_level === "HIGH";
            const isMedium = scan.risk_level === "MEDIUM";
            return (
              <Link
                key={scan.id}
                href={`/report/${scan.id}`}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition hover:border-blue-500/50 hover:bg-slate-900"
              >
                <div className="flex items-center gap-4">
                  {isHigh ? (
                    <ShieldAlert className="h-8 w-8 shrink-0 text-red-400" />
                  ) : isMedium ? (
                    <AlertTriangle className="h-8 w-8 shrink-0 text-amber-400" />
                  ) : (
                    <ShieldCheck className="h-8 w-8 shrink-0 text-emerald-400" />
                  )}
                  <div>
                    <div className="text-lg font-semibold text-white">
                      {scan.app_name}
                    </div>
                    <div className="font-mono text-xs text-slate-400">
                      {scan.package_name}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="text-sm font-bold text-white">
                      Risk: {scan.risk_score} / 100
                    </div>
                    <div
                      className={`text-xs font-semibold ${
                        isHigh
                          ? "text-red-400"
                          : isMedium
                          ? "text-amber-400"
                          : "text-emerald-400"
                      }`}
                    >
                      {scan.result}
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-slate-500" />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

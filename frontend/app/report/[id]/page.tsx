"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getScanReport, ScanReport } from "@/src/services/api";
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  XCircle,
} from "lucide-react";

export default function ReportPage() {
  const params = useParams();
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;

  const [report, setReport] = useState<ScanReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    getScanReport(id)
      .then((data) => {
        setReport(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Could not load scan report. Make sure the backend is running.");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-400">
        Loading scan report #{id}...
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="py-20 text-center">
        <p className="text-red-400">{error || "Report not found."}</p>
        <Link
          href="/upload"
          className="mt-6 inline-block rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Scan Another APK
        </Link>
      </div>
    );
  }

  const level = report.risk_level?.toUpperCase() || "LOW";
  const isHigh = level === "HIGH";
  const isMedium = level === "MEDIUM";

  const badgeClass = isHigh
    ? "bg-red-500/15 text-red-400 border-red-500/40"
    : isMedium
    ? "bg-amber-500/15 text-amber-400 border-amber-500/40"
    : "bg-emerald-500/15 text-emerald-400 border-emerald-500/40";

  const barClass = isHigh
    ? "bg-red-500"
    : isMedium
    ? "bg-amber-500"
    : "bg-emerald-500";

  const details = report.details;
  const reasons = details?.report || [];
  const dangerousPerms = details?.permission?.dangerous_permissions || [];
  const allPerms = details?.apk?.permissions || [];

  return (
    <div className="space-y-8 py-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/history"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Scan History
        </Link>

        <Link
          href="/upload"
          className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Scan Another APK
        </Link>
      </div>

      {/* Header & Risk Summary */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${badgeClass}`}
              >
                {isHigh ? (
                  <ShieldAlert className="h-4 w-4" />
                ) : isMedium ? (
                  <AlertTriangle className="h-4 w-4" />
                ) : (
                  <ShieldCheck className="h-4 w-4" />
                )}
                {report.result}
              </span>
              <span className="text-xs text-slate-500">
                Report #{report.id}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold text-white">
              {report.app_name}
            </h1>
            <p className="mt-1 font-mono text-sm text-slate-400">
              {report.package_name}
            </p>
            {report.filename && (
              <p className="mt-1 text-xs text-slate-500">
                File: {report.filename} • Mode:{" "}
                {details?.apk?.analysis_mode || "standard"}
              </p>
            )}
          </div>

          <div className="min-w-[200px] rounded-xl border border-slate-800 bg-slate-950/70 p-5 text-center">
            <div className="text-xs uppercase tracking-wider text-slate-400">
              Overall Risk Score
            </div>
            <div className="mt-2 text-4xl font-extrabold text-white">
              {report.risk_score}
              <span className="text-lg font-normal text-slate-500"> / 100</span>
            </div>
            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className={`h-full rounded-full transition-all ${barClass}`}
                style={{ width: `${Math.min(100, Math.max(4, report.risk_score))}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Explainable AI Findings */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
        <h2 className="text-xl font-semibold text-white">
          Explainable AI Findings
        </h2>
        <ul className="mt-4 space-y-3">
          {reasons.map((reason, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 rounded-xl border border-slate-800/80 bg-slate-950/60 p-4 text-sm text-slate-200"
            >
              {isHigh || isMedium ? (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              )}
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Signal Breakdown */}
      {details && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
            <div className="text-xs uppercase tracking-wider text-slate-400">
              Permission Risk
            </div>
            <div className="mt-2 text-2xl font-bold text-white">
              {details.permission.permission_score} / 100
            </div>
            <p className="mt-1 text-xs text-slate-400">
              {dangerousPerms.length} dangerous permission(s)
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
            <div className="text-xs uppercase tracking-wider text-slate-400">
              Name Similarity
            </div>
            <div className="mt-2 text-2xl font-bold text-white">
              {Math.round(details.name.similarity * 100)}%
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Closest: {details.name.official_app}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
            <div className="text-xs uppercase tracking-wider text-slate-400">
              Brand / Logo Match
            </div>
            <div className="mt-2 text-2xl font-bold text-white">
              {Math.round(details.logo.score * 100)}%
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Matched: {details.logo.matched_logo}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
            <div className="text-xs uppercase tracking-wider text-slate-400">
              Developer Trust
            </div>
            <div className="mt-2 text-2xl font-bold text-white">
              {details.developer.developer_score} / 100
            </div>
            <p className="mt-1 text-xs text-slate-400">
              {details.developer.developer || "Unverified"}
            </p>
          </div>
        </div>
      )}

      {/* Permissions List */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
        <h2 className="text-xl font-semibold text-white">
          Extracted Permissions ({allPerms.length})
        </h2>
        {allPerms.length === 0 ? (
          <p className="mt-3 text-sm text-slate-400">
            No permissions extracted.
          </p>
        ) : (
          <div className="mt-4 flex flex-wrap gap-2">
            {allPerms.map((perm) => {
              const isDangerous = dangerousPerms.includes(perm);
              return (
                <span
                  key={perm}
                  className={`rounded-lg border px-3 py-1 font-mono text-xs ${
                    isDangerous
                      ? "border-red-500/40 bg-red-500/10 text-red-300"
                      : "border-slate-700 bg-slate-950 text-slate-300"
                  }`}
                >
                  {perm}
                </span>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

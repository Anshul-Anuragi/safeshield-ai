import Link from "next/link";
import { ShieldAlert, Fingerprint, FileSearch, Cpu } from "lucide-react";

const features = [
  {
    icon: FileSearch,
    title: "APK Manifest Inspection",
    desc: "Extracts package IDs, app names, and requested Android permissions.",
  },
  {
    icon: ShieldAlert,
    title: "Permission Risk Scoring",
    desc: "Flags high-risk privileges like READ_SMS, SEND_SMS, and READ_CONTACTS.",
  },
  {
    icon: Fingerprint,
    title: "Brand Impersonation Check",
    desc: "Detects typosquatting and logo cloning against official fintech apps.",
  },
  {
    icon: Cpu,
    title: "Explainable AI Reports",
    desc: "Provides clear, human-readable reasons for every risk score and verdict.",
  },
];

export default function Hero() {
  return (
    <section className="py-16">
      <span className="rounded-full bg-blue-900/60 px-4 py-2 text-sm font-medium text-blue-300 border border-blue-800">
        AI Cybersecurity Platform
      </span>

      <h1 className="mt-6 text-5xl font-extrabold tracking-tight sm:text-6xl">
        SafeShield AI
      </h1>

      <p className="mt-6 max-w-3xl text-xl text-slate-300">
        Detect fake investment and fintech applications using multi-agent
        APK analysis, NLP brand similarity, permission auditing, and
        Explainable AI.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/upload"
          className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Scan APK
        </Link>

        <Link
          href="/history"
          className="rounded-xl border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition hover:bg-slate-800"
        >
          View Scan History
        </Link>

        <Link
          href="/about"
          className="rounded-xl border border-slate-800 px-6 py-3 text-slate-400 transition hover:bg-slate-900 hover:text-slate-200"
        >
          Documentation
        </Link>
      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => {
          const Icon = f.icon;
          return (
            <div
              key={f.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
            >
              <Icon className="h-8 w-8 text-blue-400" />
              <h3 className="mt-4 text-lg font-semibold text-white">
                {f.title}
              </h3>
              <p className="mt-2 text-sm text-slate-400">{f.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
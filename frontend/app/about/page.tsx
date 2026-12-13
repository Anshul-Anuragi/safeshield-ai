export default function AboutPage() {
  return (
    <div className="max-w-4xl space-y-8 py-8">
      <div>
        <h1 className="text-4xl font-bold text-white">About SafeShield AI</h1>
        <p className="mt-4 text-lg text-slate-300">
          SafeShield AI is an AI-powered cybersecurity platform designed to
          detect fake and impersonated investment/fintech Android applications
          before users install them.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
        <h2 className="text-xl font-semibold text-white">
          Multi-Agent Analysis Pipeline
        </h2>
        <ul className="mt-4 space-y-3 text-sm text-slate-300">
          <li>
            <strong className="text-white">1. APK Agent:</strong> Extracts app
            name, package ID, and requested Android permissions from uploaded
            APKs.
          </li>
          <li>
            <strong className="text-white">2. Permission Agent:</strong> Audits
            high-risk permissions such as{" "}
            <code className="text-blue-300">READ_SMS</code>,{" "}
            <code className="text-blue-300">SEND_SMS</code>,{" "}
            <code className="text-blue-300">READ_CONTACTS</code>, and{" "}
            <code className="text-blue-300">ACCESS_FINE_LOCATION</code>.
          </li>
          <li>
            <strong className="text-white">3. Name & Brand Agents:</strong>{" "}
            Compares app names and brand signatures against verified official
            fintech apps (Groww, PhonePe, Zerodha, Upstox, Paytm, Angel One).
          </li>
          <li>
            <strong className="text-white">4. Developer Trust Agent:</strong>{" "}
            Evaluates publisher verification, install volume, and review
            signals.
          </li>
          <li>
            <strong className="text-white">5. Risk & Report Agents:</strong>{" "}
            Combines all signals into a 0–100 risk score and generates
            human-readable Explainable AI reasons.
          </li>
        </ul>
      </div>
    </div>
  );
}

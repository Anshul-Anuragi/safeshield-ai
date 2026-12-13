"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import { uploadAPK, scanSampleAPK } from "../../src/services/api";
import toast from "react-hot-toast";
import { UploadCloud, Loader2, ShieldAlert, ShieldCheck } from "lucide-react";

const SAMPLES = [
  { name: "growww.apk", label: "Growww (Fake Clone)", fake: true },
  { name: "phonepay.apk", label: "PhonePay (Fake Clone)", fake: true },
  { name: "groww.apk", label: "Groww (Official App)", fake: false },
  { name: "phonepe.apk", label: "PhonePe (Official App)", fake: false },
];

export default function UploadCard() {
  const [loading, setLoading] = useState(false);
  const [statusText, setStatusText] = useState("");
  const router = useRouter();

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (!acceptedFiles.length) return;

      const file = acceptedFiles[0];

      if (!file.name.toLowerCase().endsWith(".apk")) {
        toast.error("Please upload an .apk file.");
        return;
      }

      setLoading(true);
      setStatusText(`Analyzing ${file.name}...`);

      try {
        const result = await uploadAPK(file);
        toast.success("APK Analyzed Successfully");
        router.push(`/report/${result.id}`);
      } catch (err) {
        console.error(err);
        toast.error("Analysis failed. Is the backend running on port 8000?");
        setLoading(false);
        setStatusText("");
      }
    },
    [router]
  );

  const handleSampleScan = async (sampleName: string) => {
    setLoading(true);
    setStatusText(`Running AI pipeline on ${sampleName}...`);
    try {
      const result = await scanSampleAPK(sampleName);
      toast.success("Sample APK Analyzed");
      router.push(`/report/${result.id}`);
    } catch (err) {
      console.error(err);
      toast.error("Sample scan failed. Is the backend running on port 8000?");
      setLoading(false);
      setStatusText("");
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    disabled: loading,
  });

  return (
    <div className="mt-10 space-y-8">
      <div
        {...getRootProps()}
        className={`cursor-pointer rounded-2xl border-2 border-dashed p-16 text-center transition ${
          isDragActive
            ? "border-blue-400 bg-slate-900"
            : "border-blue-500/70 bg-slate-900/40 hover:bg-slate-900"
        } ${loading ? "pointer-events-none opacity-60" : ""}`}
      >
        <input {...getInputProps()} />

        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-500/10 text-blue-400">
          {loading ? (
            <Loader2 className="h-7 w-7 animate-spin" />
          ) : (
            <UploadCloud className="h-7 w-7" />
          )}
        </div>

        <h2 className="mt-4 text-2xl font-bold text-white">
          {loading ? "Scanning APK..." : "Drop your Android APK here"}
        </h2>

        <p className="mt-2 text-slate-400">
          {loading
            ? statusText
            : "Drag & drop a .apk file, or click to browse"}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
          Or Test Built-in Sample APKs
        </h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SAMPLES.map((sample) => (
            <button
              key={sample.name}
              type="button"
              disabled={loading}
              onClick={() => handleSampleScan(sample.name)}
              className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-left text-sm transition hover:border-blue-500/60 hover:bg-slate-900 disabled:opacity-50"
            >
              {sample.fake ? (
                <ShieldAlert className="h-5 w-5 shrink-0 text-red-400" />
              ) : (
                <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-400" />
              )}
              <div>
                <div className="font-medium text-white">{sample.label}</div>
                <div className="text-xs text-slate-500">{sample.name}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

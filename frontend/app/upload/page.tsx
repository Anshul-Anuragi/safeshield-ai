import UploadCard from "@/components/Upload/UploadCard";

export default function UploadPage() {
  return (
    <main>

      <h1 className="text-5xl font-bold">
        Upload APK
      </h1>

      <p className="mt-3 text-slate-400">
        Upload your Android APK for AI Analysis
      </p>

      <UploadCard />

    </main>
  );
}
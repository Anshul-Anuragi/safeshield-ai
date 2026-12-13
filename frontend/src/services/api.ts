import axios from "axios";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export const api = axios.create({
  baseURL: API_BASE_URL,
});

export interface ScanSummary {
  id: number;
  filename: string | null;
  app_name: string;
  package_name: string;
  risk_score: number;
  risk_level: "HIGH" | "MEDIUM" | "LOW" | string;
  result: string;
  created_at: string | null;
}

export interface ScanDetails {
  apk: {
    app_name: string;
    package_name: string;
    permissions: string[];
    developer?: string;
    verified_developer?: boolean;
    downloads?: number;
    reviews?: number;
    analysis_mode?: string;
  };
  permission: {
    permission_score: number;
    dangerous_permissions: string[];
  };
  name: {
    official_app: string;
    official_package?: string;
    is_official_package?: boolean;
    similarity: number;
  };
  logo: {
    matched_logo: string;
    score: number;
    reference_logo_checked?: boolean;
  };
  developer: {
    developer?: string;
    verified?: boolean;
    downloads?: number;
    reviews?: number;
    developer_score: number;
  };
  risk: {
    risk: number;
    level: string;
    verdict?: string;
  };
  report: string[];
}

export interface ScanReport extends ScanSummary {
  details: ScanDetails;
}

export async function uploadAPK(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post("/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
}

export async function scanSampleAPK(sampleName: string) {
  const response = await api.post(`/scan-sample/${sampleName}`);
  return response.data;
}

export async function getScanHistory(): Promise<ScanSummary[]> {
  const response = await api.get("/history");
  return response.data;
}

export async function getScanReport(id: string | number): Promise<ScanReport> {
  const response = await api.get(`/report/${id}`);
  return response.data;
}

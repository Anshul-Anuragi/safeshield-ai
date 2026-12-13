import "./globals.css";
import MainLayout from "@/components/Layout/MainLayout";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "SafeShield AI",
  description: "AI Powered Fake Investment App Detection",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <MainLayout>
          {children}
        </MainLayout>
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChurnStop — Automated Exit Interviews for SaaS",
  description: "Trigger personalized exit surveys when users cancel. Analyze churn patterns and turn cancellations into actionable insights."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1c412f06-47d4-4a87-a355-9c986bfb734d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}

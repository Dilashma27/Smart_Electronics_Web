import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Smart Electronics",
    template: "%s | Smart Electronics",
  },
  description: "Smart Electronics storefront",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        className="antialiased"
        style={{
          margin: 0,
          minHeight: "100vh",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "32px 16px",
          backgroundColor: "#e6f4fa",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "400px",
            borderRadius: "28px",
            backgroundColor: "#FFFFFF",
            padding: "36px 28px",
            boxShadow: "0 18px 45px rgba(15, 23, 42, 0.14)",
            boxSizing: "border-box",
          }}
        >
          {children}
        </div>
      </body>
    </html>
  );
}
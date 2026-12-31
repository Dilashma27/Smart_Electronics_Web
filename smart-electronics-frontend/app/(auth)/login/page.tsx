import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Sign in | Smart Electronics" };

export default function LoginPage() {
  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: "24px" }}>
        <h1
          style={{
            margin: 0,
            fontSize: "24px",
            fontWeight: 700,
            color: "#0F172A",
          }}
        >
          Sign In
        </h1>
        <p style={{ margin: "6px 0 0", fontSize: "13px", color: "#64748B" }}>
          Welcome to Smart Electronics
        </p>
      </div>

      <LoginForm />

      <p
        style={{
          marginTop: "22px",
          marginBottom: 0,
          textAlign: "center",
          fontSize: "13px",
          color: "#64748B",
        }}
      >
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          style={{ color: "#243B8A", fontWeight: 600, textDecoration: "none" }}
        >
          Sign up
        </Link>
      </p>
    </div>
  );
}
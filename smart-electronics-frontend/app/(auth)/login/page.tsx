import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <section className="auth-shell">
      <div className="auth-card">
        {/* Left: Brand Logo Panel */}
        <div className="auth-brand">
          <img
            src="/Smart logo.png"
            alt="Smart Electronics logo"
            className="auth-logo"
          />
          <p className="auth-tagline">
            Devices, accessories, and everyday tech in one place.
          </p>
        </div>

        {/* Right: Login Form Panel */}
        <div className="auth-panel">
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Sign in to your Smart Electronics account</p>

          <LoginForm />

          <p className="auth-footer">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="auth-link">
              Create account
            </Link>
          </p>
        </div>
      </div>

      <style>{`
        .auth-shell {
          position: fixed;
          inset: 0;
          background: #e6f4fa;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          overflow-y: auto;
          box-sizing: border-box;
        }
        .auth-card {
          width: 100%;
          max-width: 960px;
          min-height: 560px;
          display: grid;
          grid-template-columns: 42% 58%;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 24px 60px rgba(15, 23, 42, 0.16);
          background: #ffffff;
        }
        .auth-brand {
          background: #f8fafc;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 40px 28px;
          text-align: center;
        }
        .auth-logo {
          width: 240px;
          max-width: 100%;
          height: auto;
          object-fit: contain;
        }
        .auth-tagline {
          margin: 14px 0 0;
          font-size: 13px;
          color: #475569;
          max-width: 250px;
        }
        .auth-panel {
          background: #243b8a;
          padding: 36px 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .auth-title {
          margin: 0 0 6px;
          font-size: 26px;
          font-weight: 700;
          color: #ffffff;
        }
        .auth-subtitle {
          margin: 0 0 20px;
          font-size: 13px;
          color: #dbeafe;
        }
        .auth-footer {
          margin: 18px 0 0;
          font-size: 13px;
          color: #dbeafe;
          text-align: center;
        }
        .auth-link {
          color: #ffffff;
          font-weight: 700;
          text-decoration: underline;
        }
        @media (max-width: 768px) {
          .auth-card {
            grid-template-columns: 1fr;
            max-width: 440px;
          }
          .auth-panel {
            padding: 28px 22px;
          }
        }
      `}</style>
    </section>
  );
}
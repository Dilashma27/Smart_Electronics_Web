import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <section className="register-shell">
      <div className="register-card">
        <div className="register-brand">
          <img
            src="/Smart logo.png"
            alt="Smart Electronics logo"
            className="register-logo"
          />
          <p className="register-tagline">
            Devices, accessories, and everyday tech in one place.
          </p>
        </div>

        <div className="register-panel">
          <h1 className="register-title">Create an Account</h1>

          <RegisterForm />

          <p className="register-footer">
            Already have an account?{" "}
            <Link href="/login" className="register-link">
              Sign in
            </Link>
          </p>
        </div>
      </div>

      <style>{`
        .register-shell {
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
        .register-card {
          width: 100%;
          max-width: 960px;
          min-height: 600px;
          display: grid;
          grid-template-columns: 42% 58%;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 24px 60px rgba(15, 23, 42, 0.16);
          background: #ffffff;
        }
        .register-brand {
          background: #f8fafc;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 40px 28px;
          text-align: center;
        }
        .register-logo {
          width: 240px;
          max-width: 100%;
          height: auto;
          object-fit: contain;
        }
        .register-tagline {
          margin: 14px 0 0;
          font-size: 13px;
          color: #475569;
          max-width: 250px;
        }
        .register-panel {
          background: #243b8a;
          padding: 36px 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .register-title {
          margin: 0 0 16px;
          font-size: 26px;
          font-weight: 700;
          color: #ffffff;
        }
        .register-footer {
          margin: 16px 0 0;
          font-size: 13px;
          color: #dbeafe;
          text-align: center;
        }
        .register-link {
          color: #ffffff;
          font-weight: 700;
          text-decoration: underline;
        }
        @media (max-width: 768px) {
          .register-card {
            grid-template-columns: 1fr;
            max-width: 440px;
          }
          .register-panel {
            padding: 28px 22px;
          }
        }
      `}</style>
    </section>
  );
}
"use client";

import "reflect-metadata";
import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LoginDto } from "@/lib/dto/login.dto";
import { EyeIcon, GoogleIcon } from "./AuthIcons";

const resolver = classValidatorResolver(LoginDto);

const pill: CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  borderRadius: "9999px",
  fontSize: "14px",
  cursor: "pointer",
};

const inputStyle = (err?: boolean): CSSProperties => ({
  ...pill,
  border: err ? "1.5px solid #DC2626" : "1.5px solid transparent",
  backgroundColor: "#E8EEF8",
  padding: "13px 18px",
  color: "#0F172A",
  outline: "none",
  cursor: "text",
});

const srOnly: CSSProperties = {
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
};

const errText: CSSProperties = {
  margin: "6px 0 0 14px",
  fontSize: "12px",
  fontWeight: 500,
  color: "#DC2626",
};

export function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginDto>({ resolver });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const onValid = (data: LoginDto) => {
    console.log("Login form values:", { ...data, password: "(hidden)", rememberMe });
    alert("Ready to send to backend");
  };

  return (
    <form noValidate onSubmit={handleSubmit(onValid)} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <div>
        <label htmlFor="email" style={srOnly}>Email address</label>
        <input id="email" type="email" placeholder="Email address" autoComplete="email" aria-invalid={!!errors.email} style={inputStyle(!!errors.email)} {...register("email")} />
        {errors.email && <p role="alert" style={errText}>{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="password" style={srOnly}>Password</label>
        <div style={{ position: "relative" }}>
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            style={{ ...inputStyle(!!errors.password), paddingRight: "46px" }}
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword((p) => !p)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            style={{ position: "absolute", inset: "0 14px 0 auto", display: "flex", alignItems: "center", background: "none", border: "none", cursor: "pointer", color: "#475569" }}
          >
            <EyeIcon open={showPassword} />
          </button>
        </div>
        {errors.password && <p role="alert" style={errText}>{errors.password.message}</p>}
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 4px", fontSize: "12px" }}>
        <label style={{ display: "flex", alignItems: "center", gap: "8px", color: "#475569", cursor: "pointer" }}>
          <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
          Remember me
        </label>
        <Link href="/forget-password" style={{ color: "#243B8A", fontWeight: 600, textDecoration: "none" }}>
          Forgot password?
        </Link>
      </div>

      <button
        type="submit"
        style={{ ...pill, marginTop: "4px", border: "none", backgroundColor: "#243B8A", padding: "13px", fontWeight: 600, color: "#FFF", boxShadow: "0 4px 12px rgba(36, 59, 138, 0.25)" }}
      >
        Login
      </button>

      <div style={{ display: "flex", alignItems: "center", gap: "10px", margin: "2px 0", fontSize: "12px", color: "#64748B" }}>
        <div style={{ flex: 1, height: "1px", backgroundColor: "#E2E8F0" }} />
        <span>or continue with</span>
        <div style={{ flex: 1, height: "1px", backgroundColor: "#E2E8F0" }} />
      </div>

      <button
        type="button"
        onClick={() => console.log("Continue with Google clicked")}
        style={{ ...pill, display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", whiteSpace: "nowrap", border: "1px solid #CBD5E1", backgroundColor: "#FFF", padding: "11px 16px", fontSize: "13px", fontWeight: 600, color: "#334155" }}
      >
        <GoogleIcon />
        Continue with Google
      </button>
    </form>
  );
}
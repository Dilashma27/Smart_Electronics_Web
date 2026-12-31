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
  border: err ? "1.5px solid #FCA5A5" : "1.5px solid transparent",
  backgroundColor: "#F8FAFC",
  padding: "12px 18px",
  color: "#0F172A",
  outline: "none",
  cursor: "text",
});

const labelStyle: CSSProperties = {
  display: "block",
  fontSize: "12px",
  fontWeight: 600,
  color: "#E2E8F0",
  marginBottom: "5px",
  marginLeft: "4px",
};

const errText: CSSProperties = {
  margin: "5px 0 0 12px",
  fontSize: "12px",
  fontWeight: 500,
  color: "#FCA5A5",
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
        <label htmlFor="email" style={labelStyle}>Email Address</label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email address"
          autoComplete="email"
          aria-invalid={!!errors.email}
          style={inputStyle(!!errors.email)}
          {...register("email")}
        />
        {errors.email && <p role="alert" style={errText}>{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="password" style={labelStyle}>Password</label>
        <div style={{ position: "relative" }}>
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            style={{ ...inputStyle(!!errors.password), paddingRight: "46px" }}
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword((p) => !p)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            style={{ position: "absolute", inset: "0 12px 0 auto", display: "flex", alignItems: "center", background: "none", border: "none", cursor: "pointer", color: "#475569" }}
          >
            <EyeIcon open={showPassword} />
          </button>
        </div>
        {errors.password && <p role="alert" style={errText}>{errors.password.message}</p>}
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 4px", fontSize: "12px" }}>
        <label style={{ display: "flex", alignItems: "center", gap: "8px", color: "#E2E8F0", cursor: "pointer" }}>
          <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} style={{ cursor: "pointer" }} />
          Remember me
        </label>
        <Link href="/forget-password" style={{ color: "#FFFFFF", fontWeight: 600, textDecoration: "underline" }}>
          Forgot password?
        </Link>
      </div>

      <button
        type="submit"
        style={{
          ...pill,
          marginTop: "4px",
          border: "none",
          backgroundColor: "#FFFFFF",
          padding: "12px 16px",
          fontWeight: 700,
          color: "#243B8A",
          boxShadow: "0 6px 16px rgba(15, 23, 42, 0.25)",
        }}
      >
        Login →
      </button>

      <div style={{ display: "flex", alignItems: "center", gap: "10px", margin: "2px 0", fontSize: "12px", color: "#CBD5E1" }}>
        <div style={{ flex: 1, height: "1px", backgroundColor: "rgba(255,255,255,0.25)" }} />
        <span>or continue with</span>
        <div style={{ flex: 1, height: "1px", backgroundColor: "rgba(255,255,255,0.25)" }} />
      </div>

      <button
        type="button"
        onClick={() => console.log("Continue with Google clicked")}
        style={{
          ...pill,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
          whiteSpace: "nowrap",
          border: "1px solid rgba(255,255,255,0.35)",
          backgroundColor: "rgba(255,255,255,0.12)",
          padding: "11px 16px",
          fontSize: "13px",
          fontWeight: 600,
          color: "#FFFFFF",
        }}
      >
        <GoogleIcon />
        Continue with Google
      </button>
    </form>
  );
}
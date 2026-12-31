"use client";

import "reflect-metadata";
import { useState, type CSSProperties } from "react";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { RegisterDto } from "@/lib/dto/register.dto";
import { EyeIcon } from "./AuthIcons";

const resolver = classValidatorResolver(RegisterDto);

const inputStyle = (hasError: boolean): CSSProperties => ({
  width: "100%",
  boxSizing: "border-box",
  borderRadius: "9999px",
  border: hasError ? "1.5px solid #FCA5A5" : "1.5px solid transparent",
  backgroundColor: "#F8FAFC",
  padding: "11px 16px",
  fontSize: "14px",
  color: "#0F172A",
  outline: "none",
});

const labelStyle: CSSProperties = {
  display: "block",
  fontSize: "12px",
  fontWeight: 600,
  color: "#E2E8F0",
  marginBottom: "5px",
  marginLeft: "4px",
};

const errorStyle: CSSProperties = {
  margin: "4px 0 0 12px",
  fontSize: "12px",
  fontWeight: 500,
  color: "#FCA5A5",
};

const eyeBtnStyle: CSSProperties = {
  position: "absolute",
  top: "50%",
  right: "10px",
  transform: "translateY(-50%)",
  width: "32px",
  height: "32px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "transparent",
  border: "none",
  cursor: "pointer",
  color: "#475569",
};

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterDto>({
    resolver,
    defaultValues: { acceptTerms: false },
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const onValid = ({ confirmPassword: _confirm, acceptTerms: _terms, ...payload }: RegisterDto) => {
    console.log("Register form values:", { ...payload, password: "(hidden)" });
    alert("Ready to send to backend");
  };

  return (
    <form noValidate onSubmit={handleSubmit(onValid)} style={{ display: "flex", flexDirection: "column", gap: "11px" }}>
      <div>
        <label htmlFor="name" style={labelStyle}>Full Name</label>
        <input id="name" placeholder="Enter your full name" autoComplete="name" aria-invalid={!!errors.name} style={inputStyle(!!errors.name)} {...register("name")} />
        {errors.name && <p role="alert" style={errorStyle}>{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="email" style={labelStyle}>Email Address</label>
        <input id="email" type="email" placeholder="Enter your email address" autoComplete="email" aria-invalid={!!errors.email} style={inputStyle(!!errors.email)} {...register("email")} />
        {errors.email && <p role="alert" style={errorStyle}>{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="phone" style={labelStyle}>Phone Number</label>
        <input id="phone" type="tel" placeholder="Enter your phone number" autoComplete="tel" aria-invalid={!!errors.phone} style={inputStyle(!!errors.phone)} {...register("phone")} />
        {errors.phone && <p role="alert" style={errorStyle}>{errors.phone.message}</p>}
      </div>

      <div>
        <label htmlFor="password" style={labelStyle}>Create Password</label>
        <div style={{ position: "relative" }}>
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Create a password"
            autoComplete="new-password"
            aria-invalid={!!errors.password}
            style={{ ...inputStyle(!!errors.password), paddingRight: "44px" }}
            {...register("password")}
          />
          <button type="button" onClick={() => setShowPassword((p) => !p)} aria-label={showPassword ? "Hide password" : "Show password"} style={eyeBtnStyle}>
            <EyeIcon open={showPassword} />
          </button>
        </div>
        {errors.password ? (
          <p role="alert" style={errorStyle}>{errors.password.message}</p>
        ) : (
          <p style={{ margin: "4px 0 0 12px", fontSize: "11px", color: "#CBD5E1" }}>
            8 or more characters, with a letter and a number.
          </p>
        )}
      </div>

      <div>
        <label htmlFor="confirmPassword" style={labelStyle}>Confirm Password</label>
        <div style={{ position: "relative" }}>
          <input
            id="confirmPassword"
            type={showConfirm ? "text" : "password"}
            placeholder="Type it again"
            autoComplete="new-password"
            aria-invalid={!!errors.confirmPassword}
            style={{ ...inputStyle(!!errors.confirmPassword), paddingRight: "44px" }}
            {...register("confirmPassword")}
          />
          <button type="button" onClick={() => setShowConfirm((p) => !p)} aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"} style={eyeBtnStyle}>
            <EyeIcon open={showConfirm} />
          </button>
        </div>
        {errors.confirmPassword && <p role="alert" style={errorStyle}>{errors.confirmPassword.message}</p>}
      </div>

      <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "#E2E8F0", cursor: "pointer", padding: "2px 4px" }}>
        <input type="checkbox" style={{ cursor: "pointer" }} {...register("acceptTerms")} />
        <span>I agree to the Terms &amp; Privacy Policy</span>
      </label>
      {errors.acceptTerms && <p role="alert" style={errorStyle}>{errors.acceptTerms.message}</p>}

      <button
        type="submit"
        style={{
          marginTop: "6px",
          width: "100%",
          borderRadius: "9999px",
          border: "none",
          backgroundColor: "#FFFFFF",
          padding: "12px 16px",
          fontSize: "14px",
          fontWeight: 700,
          color: "#243B8A",
          cursor: "pointer",
          boxShadow: "0 6px 16px rgba(15, 23, 42, 0.25)",
        }}
      >
        Sign Up →
      </button>
    </form>
  );
}
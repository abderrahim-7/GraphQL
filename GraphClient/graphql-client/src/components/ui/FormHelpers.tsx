import { useState } from "react";

interface FieldProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  placeholder?: string;
}

export function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: FieldProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      <label
        style={{
          fontSize: 11,
          fontFamily: "var(--font-mono)",
          color: "var(--muted)",
          letterSpacing: 0.5,
        }}
      >
        {label.toUpperCase()}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          background: "var(--bg)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: "9px 12px",
          color: "var(--text)",
          fontFamily: "var(--font-sans)",
          fontSize: 13,
          outline: "none",
        }}
      />
    </div>
  );
}

interface FormActionsProps {
  onSubmit: () => void;
  onCancel: () => void;
  submitLabel?: string;
}

export function FormActions({
  onSubmit,
  onCancel,
  submitLabel = "Save",
}: FormActionsProps) {
  return (
    <div
      style={{
        display: "flex",
        gap: 10,
        justifyContent: "flex-end",
        marginTop: 8,
      }}
    >
      <button
        onClick={onCancel}
        style={{
          background: "transparent",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: "8px 16px",
          color: "var(--muted)",
          fontFamily: "var(--font-sans)",
          fontSize: 13,
          cursor: "pointer",
        }}
      >
        Cancel
      </button>
      <button
        onClick={onSubmit}
        style={{
          background: "var(--accent)",
          border: "none",
          borderRadius: "var(--radius)",
          padding: "8px 20px",
          color: "#fff",
          fontFamily: "var(--font-sans)",
          fontWeight: 600,
          fontSize: 13,
          cursor: "pointer",
        }}
      >
        {submitLabel}
      </button>
    </div>
  );
}

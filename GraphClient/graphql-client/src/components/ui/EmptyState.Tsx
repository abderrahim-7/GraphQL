interface Props {
  icon?: string;
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
}

export default function EmptyState({
  icon,
  title,
  description,
  action,
}: Props) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 32px",
        gap: 12,
        textAlign: "center",
      }}
    >
      {icon && (
        <div style={{ fontSize: 40, marginBottom: 4, opacity: 0.5 }}>
          {icon}
        </div>
      )}
      <div style={{ fontSize: 16, fontWeight: 600, color: "var(--text)" }}>
        {title}
      </div>
      {description && (
        <div style={{ fontSize: 13, color: "var(--muted)", maxWidth: 280 }}>
          {description}
        </div>
      )}
      {action && (
        <button
          onClick={action.onClick}
          style={{
            marginTop: 8,
            background: "var(--accent)",
            color: "#fff",
            border: "none",
            borderRadius: "var(--radius)",
            padding: "9px 20px",
            fontFamily: "var(--font-sans)",
            fontWeight: 600,
            fontSize: 13,
            cursor: "pointer",
          }}
        >
          {action.label}
        </button>
      )}
    </div>
  );
}

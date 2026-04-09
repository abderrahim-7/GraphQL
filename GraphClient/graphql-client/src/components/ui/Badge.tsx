const colors: Record<string, string> = {
  pending: "#fbbf24",
  paid: "#60a5fa",
  shipped: "#a78bfa",
  delivered: "#4ade80",
};

export default function Badge({ value }: { value: string }) {
  return (
    <span
      style={{
        display: "inline-block",
        padding: "2px 8px",
        borderRadius: 4,
        fontSize: 11,
        fontFamily: "var(--font-mono)",
        fontWeight: 500,
        color: colors[value] ?? "var(--muted)",
        border: `1px solid ${colors[value] ?? "var(--border)"}`,
        background: (colors[value] ?? "var(--muted)") + "18",
      }}
    >
      {value}
    </span>
  );
}

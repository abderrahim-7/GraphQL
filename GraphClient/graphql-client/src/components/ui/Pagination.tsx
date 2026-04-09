interface Props {
  page: number;
  hasMore: boolean;
  onPrev: () => void;
  onNext: () => void;
}

export default function Pagination({ page, hasMore, onPrev, onNext }: Props) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        gap: 12,
        padding: "16px 32px",
        borderTop: "1px solid var(--border)",
      }}
    >
      <button
        onClick={onPrev}
        disabled={page <= 1}
        style={{
          background: "transparent",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: "6px 14px",
          fontFamily: "var(--font-mono)",
          fontSize: 12,
          color: page <= 1 ? "var(--border)" : "var(--muted)",
          cursor: page <= 1 ? "not-allowed" : "pointer",
        }}
      >
        ← Prev
      </button>

      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 12,
          color: "var(--muted)",
        }}
      >
        Page {page}
      </span>

      <button
        onClick={onNext}
        disabled={!hasMore}
        style={{
          background: "transparent",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: "6px 14px",
          fontFamily: "var(--font-mono)",
          fontSize: 12,
          color: !hasMore ? "var(--border)" : "var(--muted)",
          cursor: !hasMore ? "not-allowed" : "pointer",
        }}
      >
        Next →
      </button>
    </div>
  );
}

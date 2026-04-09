interface SearchInput {
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  onSearch: () => void;
}

interface Props {
  title: string;
  onAdd?: () => void;
  searches?: SearchInput[];
}

export default function TopBar({ title, onAdd, searches = [] }: Props) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "16px 32px",
        borderBottom: "1px solid var(--border)",
        gap: 16,
        flexWrap: "wrap",
      }}
    >
      <h1 style={{ fontSize: 20, fontWeight: 700, whiteSpace: "nowrap" }}>
        {title}
      </h1>

      {searches.length > 0 && (
        <div style={{ display: "flex", gap: 10, flex: 1, flexWrap: "wrap" }}>
          {searches.map((s, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                gap: 0,
                flex: 1,
                minWidth: 180,
                maxWidth: 300,
              }}
            >
              <input
                value={s.value}
                onChange={(e) => s.onChange(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && s.onSearch()}
                placeholder={s.placeholder}
                style={{
                  flex: 1,
                  background: "var(--bg)",
                  border: "1px solid var(--border)",
                  borderRight: "none",
                  borderRadius: "var(--radius) 0 0 var(--radius)",
                  padding: "7px 12px",
                  color: "var(--text)",
                  fontFamily: "var(--font-mono)",
                  fontSize: 12,
                  outline: "none",
                }}
              />
              <button
                onClick={s.onSearch}
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "0 var(--radius) var(--radius) 0",
                  padding: "7px 12px",
                  color: "var(--muted)",
                  cursor: "pointer",
                  fontSize: 13,
                }}
              >
                ↵
              </button>
            </div>
          ))}
        </div>
      )}

      {onAdd && (
        <button
          onClick={onAdd}
          style={{
            background: "var(--accent)",
            color: "#fff",
            border: "none",
            borderRadius: "var(--radius)",
            padding: "8px 18px",
            fontFamily: "var(--font-sans)",
            fontWeight: 600,
            fontSize: 13,
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
        >
          + New
        </button>
      )}
    </div>
  );
}

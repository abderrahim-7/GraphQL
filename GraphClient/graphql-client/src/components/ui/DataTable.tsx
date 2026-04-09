interface Column<T> {
  key: keyof T | string;
  label: string;
  render?: (row: T) => React.ReactNode;
}
interface Props<T> {
  columns: Column<T>[];
  data: T[];
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
}

export default function DataTable<T extends { id: string }>({
  columns,
  data,
  onEdit,
  onDelete,
}: Props<T>) {
  if (!data.length)
    return (
      <div
        style={{
          padding: 48,
          textAlign: "center",
          color: "var(--muted)",
          fontFamily: "var(--font-mono)",
          fontSize: 13,
        }}
      >
        No data found.
      </div>
    );

  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}
      >
        <thead>
          <tr>
            {columns.map((c) => (
              <th
                key={String(c.key)}
                style={{
                  padding: "10px 16px",
                  textAlign: "left",
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  letterSpacing: 1,
                  color: "var(--muted)",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                {c.label.toUpperCase()}
              </th>
            ))}
            {(onEdit || onDelete) && (
              <th style={{ borderBottom: "1px solid var(--border)" }} />
            )}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr
              key={row.id}
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              {columns.map((c) => (
                <td
                  key={String(c.key)}
                  style={{ padding: "12px 16px", color: "var(--text)" }}
                >
                  {c.render
                    ? c.render(row)
                    : String((row as any)[c.key] ?? "—")}
                </td>
              ))}
              {(onEdit || onDelete) && (
                <td
                  style={{
                    padding: "12px 16px",
                    display: "flex",
                    gap: 8,
                    justifyContent: "flex-end",
                  }}
                >
                  {onEdit && (
                    <button
                      onClick={() => onEdit(row)}
                      style={btnStyle("var(--accent)")}
                    >
                      Edit
                    </button>
                  )}
                  {onDelete && (
                    <button
                      onClick={() => onDelete(row)}
                      style={btnStyle("var(--danger)")}
                    >
                      Delete
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const btnStyle = (color: string): React.CSSProperties => ({
  background: "transparent",
  border: `1px solid ${color}`,
  color,
  borderRadius: 6,
  padding: "4px 10px",
  fontFamily: "var(--font-mono)",
  fontSize: 11,
  cursor: "pointer",
});

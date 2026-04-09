import { useEffect, useState } from "react";
import { getCategories } from "../../api/categories";
import TopBar from "../layout/TopBar";
import { Tag } from "lucide-react";

export default function CategoriesSection() {
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <TopBar title="Categories" />
      <div style={{ padding: 32, display: "flex", flexWrap: "wrap", gap: 12 }}>
        {categories.length === 0 ? (
          <EmptyInline label="No categories found." />
        ) : (
          categories.map((cat) => (
            <div
              key={cat}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 18px",
                borderRadius: "var(--radius)",
                border: "1px solid var(--border)",
                background: "var(--surface)",
                fontFamily: "var(--font-mono)",
                fontSize: 13,
                color: "var(--text)",
              }}
            >
              <Tag size={14} color="var(--accent)" />
              {cat}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function EmptyInline({ label }: { label: string }) {
  return (
    <div
      style={{
        color: "var(--muted)",
        fontFamily: "var(--font-mono)",
        fontSize: 13,
        padding: "16px 0",
      }}
    >
      {label}
    </div>
  );
}

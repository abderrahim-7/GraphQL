import { Package, Users, ShoppingCart, Tag } from "lucide-react";
import type { Section } from "../../types";

const links: { id: Section; label: string; icon: React.ReactNode }[] = [
  { id: "products", label: "Products", icon: <Package size={18} /> },
  { id: "sellers", label: "Sellers", icon: <Users size={18} /> },
  { id: "orders", label: "Orders", icon: <ShoppingCart size={18} /> },
  { id: "categories", label: "Categories", icon: <Tag size={18} /> },
];

interface Props {
  active: Section;
  onSelect: (s: Section) => void;
}

export default function Sidebar({ active, onSelect }: Props) {
  return (
    <aside
      style={{
        width: 220,
        minHeight: "100vh",
        background: "var(--surface)",
        borderRight: "1px solid var(--border)",
        padding: "32px 16px",
        display: "flex",
        flexDirection: "column",
        gap: 8,
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          color: "var(--muted)",
          letterSpacing: 2,
          marginBottom: 24,
          paddingLeft: 12,
        }}
      >
        GRAPHQL CLIENT
      </div>
      {links.map((l) => (
        <button
          key={l.id}
          onClick={() => onSelect(l.id)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 12px",
            borderRadius: "var(--radius)",
            border: "none",
            cursor: "pointer",
            width: "100%",
            textAlign: "left",
            fontFamily: "var(--font-sans)",
            fontSize: 14,
            fontWeight: active === l.id ? 600 : 400,
            background: active === l.id ? "var(--accent-dim)" : "transparent",
            color: active === l.id ? "var(--accent)" : "var(--muted)",
            transition: "all 0.15s",
          }}
        >
          {l.icon} {l.label}
        </button>
      ))}
    </aside>
  );
}

import { useState } from "react";
import type { Section } from "./types";
import Sidebar from "./components/layout/Sidebar";
import ProductsSection from "./components/sections/ProductSection";
import SellersSection from "./components/sections/SellerSection";
import OrdersSection from "./components/sections/OrdersSection";
import CategoriesSection from "./components/sections/CategoriesSection";

const sectionMap: Record<Section, React.ReactNode> = {
  products: <ProductsSection />,
  sellers: <SellersSection />,
  orders: <OrdersSection />,
  categories: <CategoriesSection />,
};

export default function App() {
  const [active, setActive] = useState<Section>("products");

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar active={active} onSelect={setActive} />
      <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {sectionMap[active]}
      </main>
    </div>
  );
}

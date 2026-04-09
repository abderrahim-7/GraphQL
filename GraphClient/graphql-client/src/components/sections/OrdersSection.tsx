import { useEffect, useState } from "react";
import {
  getOrders,
  getOrdersByProduct,
  getOrdersByCustomer,
  deleteOrder,
  createOrder,
  updateOrderStatus,
} from "../../api/orders";
import type { Order } from "../../types";
import TopBar from "../layout/TopBar";
import DataTable from "../ui/DataTable";
import EmptyState from "../ui/EmptyState";
import Modal from "../ui/Modal";
import Badge from "../ui/Badge";
import { Field, FormActions } from "../ui/FormHelpers";
import Pagination from "../ui/Pagination";

const PAGE_LIMIT = 10;
const STATUS_OPTIONS: Order["status"][] = [
  "pending",
  "paid",
  "shipped",
  "delivered",
];

type FilterMode = "all" | "product" | "customer";

export default function OrdersSection() {
  const [data, setData] = useState<Order[]>([]);
  const [productSearch, setProductSearch] = useState("");
  const [customerSearch, setCustomerSearch] = useState("");
  const [filterMode, setFilterMode] = useState<FilterMode>("all");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [statusModal, setStatusModal] = useState<Order | null>(null);

  const loadPage = (p: number, mode: FilterMode = filterMode) => {
    let promise: Promise<Order[]>;
    if (mode === "product" && productSearch.trim())
      promise = getOrdersByProduct(productSearch.trim(), p, PAGE_LIMIT);
    else if (mode === "customer" && customerSearch.trim())
      promise = getOrdersByCustomer(customerSearch.trim(), p, PAGE_LIMIT);
    else promise = getOrders(p, PAGE_LIMIT);

    promise.then((results) => {
      setData(results);
      setHasMore(results.length === PAGE_LIMIT);
      setPage(p);
    });
  };

  useEffect(() => {
    loadPage(1, "all");
  }, []);

  // When input is cleared, reset to full list
  const handleProductChange = (v: string) => {
    setProductSearch(v);
    if (!v) {
      setFilterMode("all");
      loadPage(1, "all");
    }
  };

  const handleCustomerChange = (v: string) => {
    setCustomerSearch(v);
    if (!v) {
      setFilterMode("all");
      loadPage(1, "all");
    }
  };

  const handleProductSearch = () => {
    if (!productSearch.trim()) {
      setFilterMode("all");
      loadPage(1, "all");
      return;
    }
    setFilterMode("product");
    setPage(1);
    getOrdersByProduct(productSearch.trim(), 1, PAGE_LIMIT).then((results) => {
      setData(results);
      setHasMore(results.length === PAGE_LIMIT);
    });
  };

  const handleCustomerSearch = () => {
    if (!customerSearch.trim()) {
      setFilterMode("all");
      loadPage(1, "all");
      return;
    }
    setFilterMode("customer");
    setPage(1);
    getOrdersByCustomer(customerSearch.trim(), 1, PAGE_LIMIT).then(
      (results) => {
        setData(results);
        setHasMore(results.length === PAGE_LIMIT);
      },
    );
  };

  const handleDelete = (row: Order) =>
    deleteOrder(row.id).then(() =>
      setData((d) => d.filter((o) => o.id !== row.id)),
    );

  const handleStatusChange = (order: Order, status: Order["status"]) => {
    updateOrderStatus(order.id, status).then((updated) => {
      if (updated)
        setData((d) => d.map((o) => (o.id === updated.id ? updated : o)));
      setStatusModal(null);
    });
  };

  const columns = [
    {
      key: "id",
      label: "ID",
      render: (r: Order) => (
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            color: "var(--muted)",
          }}
        >
          {r.id.slice(0, 8)}…
        </span>
      ),
    },
    { key: "customerName", label: "Customer" },
    {
      key: "products",
      label: "Items",
      render: (r: Order) => (
        <span style={{ fontFamily: "var(--font-mono)" }}>
          {r.products.length} item(s)
        </span>
      ),
    },
    {
      key: "totalAmount",
      label: "Total",
      render: (r: Order) => (
        <span
          style={{ fontFamily: "var(--font-mono)", color: "var(--accent)" }}
        >
          ${r.totalAmount.toFixed(2)}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (r: Order) => (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Badge value={r.status} />
          <button
            onClick={() => setStatusModal(r)}
            style={{
              background: "transparent",
              border: "none",
              color: "var(--muted)",
              cursor: "pointer",
              fontSize: 11,
              fontFamily: "var(--font-mono)",
            }}
          >
            change
          </button>
        </div>
      ),
    },
    {
      key: "createdAt",
      label: "Created",
      render: (r: Order) => new Date(r.createdAt).toLocaleDateString(),
    },
  ];

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <TopBar
        title="Orders"
        onAdd={() => setModalOpen(true)}
        searches={[
          {
            placeholder: "Filter by product ID…",
            value: productSearch,
            onChange: handleProductChange,
            onSearch: handleProductSearch,
          },
          {
            placeholder: "Filter by customer name…",
            value: customerSearch,
            onChange: handleCustomerChange,
            onSearch: handleCustomerSearch,
          },
        ]}
      />
      <div style={{ padding: 32, flex: 1 }}>
        {data.length === 0 ? (
          <EmptyState
            icon="🛒"
            title="No orders found"
            description="Create one or try a different filter."
            action={{ label: "+ New Order", onClick: () => setModalOpen(true) }}
          />
        ) : (
          <DataTable columns={columns} data={data} onDelete={handleDelete} />
        )}
      </div>

      <Pagination
        page={page}
        hasMore={hasMore}
        onPrev={() => loadPage(page - 1)}
        onNext={() => loadPage(page + 1)}
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="New Order"
      >
        <OrderForm
          onSubmit={async (values) => {
            const created = await createOrder(values);
            if (created) setData((d) => [created, ...d]);
            setModalOpen(false);
          }}
          onCancel={() => setModalOpen(false)}
        />
      </Modal>

      <Modal
        open={!!statusModal}
        onClose={() => setStatusModal(null)}
        title="Update Order Status"
      >
        {statusModal && (
          <StatusForm
            current={statusModal.status}
            onSubmit={(s) => handleStatusChange(statusModal, s)}
            onCancel={() => setStatusModal(null)}
          />
        )}
      </Modal>
    </div>
  );
}

function OrderForm({
  onSubmit,
  onCancel,
}: {
  onSubmit: (v: any) => void;
  onCancel: () => void;
}) {
  const [values, setValues] = useState({
    customerName: "",
    totalAmount: "",
    productIds: "",
    street: "",
    city: "",
    country: "",
    zipCode: "",
  });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <Field
        label="Customer Name"
        value={values.customerName}
        onChange={set("customerName")}
      />
      <Field
        label="Total Amount"
        value={values.totalAmount}
        onChange={set("totalAmount")}
        type="number"
      />
      <Field
        label="Product IDs (comma-sep)"
        value={values.productIds}
        onChange={set("productIds")}
        placeholder="id1, id2"
      />
      <div
        style={{
          color: "var(--muted)",
          fontSize: 11,
          fontFamily: "var(--font-mono)",
          marginTop: 4,
        }}
      >
        SHIPPING ADDRESS
      </div>
      <Field label="Street" value={values.street} onChange={set("street")} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <Field label="City" value={values.city} onChange={set("city")} />
        <Field
          label="Zip Code"
          value={values.zipCode}
          onChange={set("zipCode")}
        />
      </div>
      <Field label="Country" value={values.country} onChange={set("country")} />
      <FormActions
        onSubmit={() =>
          onSubmit({
            customerName: values.customerName,
            totalAmount: Number(values.totalAmount),
            products: values.productIds.split(",").map((s) => s.trim()),
            shippingAddress: {
              street: values.street,
              city: values.city,
              country: values.country,
              zipCode: values.zipCode,
            },
          })
        }
        onCancel={onCancel}
      />
    </div>
  );
}

function StatusForm({
  current,
  onSubmit,
  onCancel,
}: {
  current: Order["status"];
  onSubmit: (s: Order["status"]) => void;
  onCancel: () => void;
}) {
  const [selected, setSelected] = useState<Order["status"]>(current);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {STATUS_OPTIONS.map((s) => (
          <button
            key={s}
            onClick={() => setSelected(s)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "10px 14px",
              borderRadius: "var(--radius)",
              border: `1px solid ${selected === s ? "var(--accent)" : "var(--border)"}`,
              background: selected === s ? "var(--accent-dim)" : "transparent",
              cursor: "pointer",
            }}
          >
            <Badge value={s} />
            {selected === s && (
              <span style={{ color: "var(--accent)", fontSize: 12 }}>✓</span>
            )}
          </button>
        ))}
      </div>
      <FormActions
        onSubmit={() => onSubmit(selected)}
        onCancel={onCancel}
        submitLabel="Update Status"
      />
    </div>
  );
}

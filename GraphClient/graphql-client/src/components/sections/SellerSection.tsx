import { useEffect, useState } from "react";
import {
  getSellers,
  getSellerById,
  deleteSeller,
  createSeller,
  updateSeller,
} from "../../api/seller";
import type { SellerFull } from "../../types";
import TopBar from "../layout/TopBar";
import DataTable from "../ui/DataTable";
import EmptyState from "../ui/EmptyState";
import Modal from "../ui/Modal";
import { Field, FormActions } from "../ui/FormHelpers";
import Pagination from "../ui/Pagination";

const PAGE_LIMIT = 10;

export default function SellersSection() {
  const [data, setData] = useState<SellerFull[]>([]);
  const [idSearch, setIdSearch] = useState("");
  const [isFiltered, setIsFiltered] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<SellerFull | null>(null);

  const loadPage = (p: number) => {
    getSellers(p, PAGE_LIMIT).then((results) => {
      setData(results);
      setHasMore(results.length === PAGE_LIMIT);
      setPage(p);
    });
  };

  useEffect(() => {
    loadPage(1);
  }, []);

  const handleIdSearch = () => {
    const q = idSearch.trim();
    if (!q) {
      setIsFiltered(false);
      loadPage(1);
      return;
    }
    getSellerById(q).then((s) => {
      setData(s ? [s] : []);
      setIsFiltered(true);
    });
  };

  const handleSearchChange = (v: string) => {
    setIdSearch(v);
    if (!v) {
      setIsFiltered(false);
      loadPage(1);
    }
  };

  const handleDelete = (row: SellerFull) =>
    deleteSeller(row.id).then(() =>
      setData((d) => d.filter((s) => s.id !== row.id)),
    );

  const handleClose = () => {
    setModalOpen(false);
    setEditing(null);
  };

  const columns = [
    { key: "storeName", label: "Store Name" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    {
      key: "rating",
      label: "Rating",
      render: (r: SellerFull) => (
        <span
          style={{ fontFamily: "var(--font-mono)", color: "var(--warning)" }}
        >
          ★ {r.rating?.toFixed(1)}
        </span>
      ),
    },
    {
      key: "address",
      label: "City",
      render: (r: SellerFull) => r.address?.city ?? "—",
    },
    {
      key: "createdAt",
      label: "Created",
      render: (r: SellerFull) => new Date(r.createdAt).toLocaleDateString(),
    },
  ];

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <TopBar
        title="Sellers"
        onAdd={() => {
          setEditing(null);
          setModalOpen(true);
        }}
        searches={[
          {
            placeholder: "Search by ID…",
            value: idSearch,
            onChange: handleSearchChange,
            onSearch: handleIdSearch,
          },
        ]}
      />
      <div style={{ padding: 32, flex: 1 }}>
        {data.length === 0 ? (
          <EmptyState
            icon="👤"
            title="No sellers found"
            description="Create one or try a different ID."
            action={{
              label: "+ New Seller",
              onClick: () => setModalOpen(true),
            }}
          />
        ) : (
          <DataTable
            columns={columns}
            data={data}
            onEdit={(r) => {
              setEditing(r);
              setModalOpen(true);
            }}
            onDelete={handleDelete}
          />
        )}
      </div>

      {!isFiltered && (
        <Pagination
          page={page}
          hasMore={hasMore}
          onPrev={() => loadPage(page - 1)}
          onNext={() => loadPage(page + 1)}
        />
      )}

      <Modal
        open={modalOpen}
        onClose={handleClose}
        title={editing ? "Edit Seller" : "New Seller"}
      >
        <SellerForm
          initial={editing}
          onSubmit={async (values) => {
            if (editing) {
              const updated = await updateSeller(editing.id, {
                storeName: values.storeName,
                phone: values.phone,
                address: values.address,
              });
              if (updated)
                setData((d) =>
                  d.map((s) => (s.id === updated.id ? updated : s)),
                );
            } else {
              const created = await createSeller(values);
              if (created) setData((d) => [created, ...d]);
            }
            handleClose();
          }}
          onCancel={handleClose}
        />
      </Modal>
    </div>
  );
}

function SellerForm({
  initial,
  onSubmit,
  onCancel,
}: {
  initial: SellerFull | null;
  onSubmit: (v: any) => void;
  onCancel: () => void;
}) {
  const [values, setValues] = useState({
    storeName: initial?.storeName ?? "",
    email: initial?.email ?? "",
    phone: initial?.phone ?? "",
    street: initial?.address?.street ?? "",
    city: initial?.address?.city ?? "",
    country: initial?.address?.country ?? "",
    zipCode: initial?.address?.zipCode ?? "",
  });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <Field
        label="Store Name"
        value={values.storeName}
        onChange={set("storeName")}
      />
      {!initial && (
        <Field
          label="Email"
          value={values.email}
          onChange={set("email")}
          placeholder="email@example.com"
        />
      )}
      <Field label="Phone" value={values.phone} onChange={set("phone")} />
      <div
        style={{
          color: "var(--muted)",
          fontSize: 11,
          fontFamily: "var(--font-mono)",
          marginTop: 4,
        }}
      >
        ADDRESS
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
            storeName: values.storeName,
            email: values.email,
            phone: values.phone,
            address: {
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

import { useEffect, useState } from "react";
import {
  getProducts,
  getProductById,
  deleteProduct,
  createProduct,
  updateProduct,
} from "../../api/products";
import type { ProductPreview } from "../../types";
import TopBar from "../layout/TopBar";
import DataTable from "../ui/DataTable";
import EmptyState from "../ui/EmptyState";
import Modal from "../ui/Modal";
import { Field, FormActions } from "../ui/FormHelpers";
import Pagination from "../ui/Pagination";

const PAGE_LIMIT = 10;

export default function ProductsSection() {
  const [data, setData] = useState<ProductPreview[]>([]);
  const [idSearch, setIdSearch] = useState("");
  const [isFiltered, setIsFiltered] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ProductPreview | null>(null);

  const loadPage = (p: number) => {
    getProducts(p, PAGE_LIMIT).then((results) => {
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
    getProductById(q).then((p) => {
      setData(p ? [p] : []);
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

  const handleDelete = (row: ProductPreview) =>
    deleteProduct(row.id).then(() =>
      setData((d) => d.filter((p) => p.id !== row.id)),
    );

  const handleClose = () => {
    setModalOpen(false);
    setEditing(null);
  };

  const columns = [
    { key: "name", label: "Name" },
    { key: "category", label: "Category" },
    {
      key: "price",
      label: "Price",
      render: (r: ProductPreview) => `$${r.price}`,
    },
  ];

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <TopBar
        title="Products"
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
            icon="📦"
            title="No products found"
            description="Create one or try a different ID."
            action={{
              label: "+ New Product",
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
        title={editing ? "Edit Product" : "New Product"}
      >
        <ProductForm
          initial={editing}
          onSubmit={async (values) => {
            if (editing) {
              const updated = await updateProduct(editing.id, {
                price: values.price,
                stock: values.stock,
              });
              if (updated)
                setData((d) =>
                  d.map((p) => (p.id === updated.id ? updated : p)),
                );
            } else {
              const created = await createProduct(values as any);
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

function ProductForm({
  initial,
  onSubmit,
  onCancel,
}: {
  initial: ProductPreview | null;
  onSubmit: (v: any) => void;
  onCancel: () => void;
}) {
  const [values, setValues] = useState({
    name: "",
    price: initial?.price ?? 0,
    thumbnail: "",
    description: "",
    currency: "USD",
    stock: 0,
    images: "",
    category: "",
    sellerId: "",
  });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setValues((v) => ({
      ...v,
      [k]: e.target.type === "number" ? Number(e.target.value) : e.target.value,
    }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {!initial && (
        <>
          <Field label="Name" value={values.name} onChange={set("name")} />
          <Field
            label="Description"
            value={values.description}
            onChange={set("description")}
          />
          <Field
            label="Thumbnail URL"
            value={values.thumbnail}
            onChange={set("thumbnail")}
          />
          <Field
            label="Images (comma-separated URLs)"
            value={values.images}
            onChange={set("images")}
          />
          <Field
            label="Category"
            value={values.category}
            onChange={set("category")}
          />
          <Field
            label="Currency"
            value={values.currency}
            onChange={set("currency")}
          />
          <Field
            label="Seller ID"
            value={values.sellerId}
            onChange={set("sellerId")}
          />
        </>
      )}
      <Field
        label="Price"
        value={String(values.price)}
        onChange={set("price")}
        type="number"
      />
      <Field
        label="Stock"
        value={String(values.stock)}
        onChange={set("stock")}
        type="number"
      />
      <FormActions
        onSubmit={() =>
          onSubmit({
            ...values,
            images: values.images.split(",").map((s) => s.trim()),
          })
        }
        onCancel={onCancel}
      />
    </div>
  );
}

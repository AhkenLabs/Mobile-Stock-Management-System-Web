"use client";

import React, { ChangeEvent, useEffect, useState } from "react";
import Table, { Columnsprops, Rowprops } from "./table";
import PopUp from "./popUp";
import InputBox from "./inputbox";

interface JsonProduct {
  id: string;
  Product_name: string;
  Initial_Stock: number;
  Current_Stock?: number;
  Price: number;
  Status?: string;
}

interface ProductsApiResponse {
  status: "success" | "error";
  data?: JsonProduct[];
}

type ProductColumnKey =
  | "Product_name"
  | "Initial_Stock"
  | "Current_Stock"
  | "Price"
  | "Actions"
  | "Status";

interface ProductTableColumn extends Columnsprops {
  key: ProductColumnKey;
}

function getCellValue(
  item: JsonProduct,
  key: ProductColumnKey,
  handleDelete: (id: string) => void,
  handleEdit: (id: string) => void,
): React.ReactNode {
  const initialStock = Number(item.Initial_Stock);
  const currentStock =
    item.Current_Stock !== undefined
      ? Number(item.Current_Stock)
      : initialStock;

  switch (key) {
    case "Product_name":
      return item.Product_name;

    case "Initial_Stock":
      return initialStock;

    case "Current_Stock":
      return currentStock;

    case "Price":
      return Number(item.Price).toLocaleString("en-US");

    case "Status":
      return item.Status ?? "Active";

    case "Actions":
      return (
        <div className="flex justify-center items-center gap-2">
          <button
            className="cursor-pointer transition-transform duration-150 hover:scale-[1.02] active:scale-95"
            type="button"
            onClick={() => handleDelete(item.id)}
          >
            <img src="/delete.png" alt="Delete product" />
          </button>

          <button
            type="button"
            onClick={() => handleEdit(item.id)}
            className="w-5 h-5 cursor-pointer transition-transform duration-150 hover:scale-[1.02] active:scale-95"
          >
            <img src="/edit.png" alt="Edit product" />
          </button>
        </div>
      );

    default:
      return null;
  }
}

function ManagementTable() {
  const [rows, setRows] = useState<Rowprops[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  // State : current product's id
  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    null,
  );

  // State: product which belongs to current id
  const [products,setProducts] = useState<JsonProduct[]>([])

  const [editForm, setEditForm] = useState({
    Product_name: "",
    Initial_Stock: "",
    Price: "",
  });

  

  const activeColumns: ProductTableColumn[] = [
    { key: "Product_name", Header: "Product Name" },
    { key: "Initial_Stock", Header: "Initial Stock Count" },
    { key: "Current_Stock", Header: "Current Stock Count" },
    { key: "Price", Header: "Price" },
    { key: "Actions", Header: "Actions" },
  ];

  const handleDelete = (id: string) => {
    setSelectedProductId(id);
    setIsDeleteOpen(true);
  };

  const handleEdit = (id: string) => {
    setSelectedProductId(id);
    setIsEditOpen(true);
  };

  const closeDeletePopup = () => {
    setIsDeleteOpen(false);
    setSelectedProductId(null);
  };

  const closeEditPopup = () => {
    setIsEditOpen(false);
    setSelectedProductId(null);
  };
  async function loadProducts() {
    try {
      setError(null);

      const res = await fetch("/api/products");

      if (!res.ok) {
        throw new Error(`Failed to fetch products (${res.status})`);
      }

      const result: ProductsApiResponse = await res.json();
      const items = Array.isArray(result.data) ? result.data : [];
      setProducts(items);

      const mappedRows: Rowprops[] = items.map((item) => ({
        id: item.id,
        data: activeColumns.map((column) =>
          getCellValue(item, column.key, handleDelete, handleEdit),
        ),
      }));

      setRows(mappedRows);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load products");
    } finally {
      setLoading(false);
    }
  }

  //  currently Selected Product 
  const selectedProduct = products.find((p) => p.id === selectedProductId);

  useEffect(() => {
    loadProducts();
  }, []); //want to change sencond parameter to rerender the management table after CRUD operstions

  if (loading) {
    return (
      <div className="p-8 text-sm text-slate-500">Loading products...</div>
    );
  }

  if (error) {
    return <div className="p-8 text-sm text-red-600">{error}</div>;
  }

  // Updating Input
  const changeHandler = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setEditForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  // Saving Updated Data
  async function handleSaveEdit(event: React.FormEvent) {
    event.preventDefault();
    if (!selectedProductId) return;

    const res = await fetch("/api/products", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: selectedProductId,
        Product_name: editForm.Product_name,
        Initial_Stock: editForm.Initial_Stock,
        Price: editForm.Price,
      }),
    });

    if (!res.ok) {
      throw new Error(`Failed to update product (${res.status})`);
    }

    closeEditPopup();
    loadProducts();
  }

  // DeleteFuction
  async function DeleteProduct() {
    const res = await fetch("/api/products", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: selectedProductId,
      }),
    });

    if (!res.ok) {
      throw new Error(`Failed to delete product (${res.status})`);
    }

    closeDeletePopup();
    await loadProducts();
  }
  return (
    <div>
      <Table columns={activeColumns} rows={rows} />

      {isDeleteOpen && selectedProduct &&(
        <form onSubmit={DeleteProduct}>
          <PopUp
            text="Delete"
            height="262px"
            Title={`Delete ${selectedProduct.Product_name}`}
            Instruction="This removes product and stock details"
            hidepopUp={closeDeletePopup}
          />
        </form>
      )}

      {isEditOpen && selectedProduct &&(
        <form onSubmit={handleSaveEdit}>
          <PopUp
            text="Save Changes"
            height="441px"
            Title={`Edit ${selectedProduct.Product_name}`}
            Instruction="Enter the product details to update its inventory."
            hidepopUp={closeEditPopup}
          >
            <div className="flex flex-col items-center justify-center gap-8.25">
              <InputBox
                name="Product_name"
                type="text"
                placeholder="Eg:Samsung A15"
                width="w-[660px]"
                label="Product Name"
                value={editForm.Product_name}
                onChange={changeHandler}
              />
              <div className="flex gap-8.25">
                <InputBox
                  name="Initial_Stock"
                  type="text"
                  placeholder="Eg:12"
                  width="w-[314px]"
                  label="Quantity"
                  value={editForm.Initial_Stock}
                  onChange={changeHandler}
                />
                <InputBox
                  name="Price"
                  type="text"
                  placeholder="Eg:35000"
                  width="w-[314px]"
                  label="Price"
                  value={editForm.Price}
                  onChange={changeHandler}
                />
              </div>
            </div>
          </PopUp>
        </form>
      )}
    </div>
  );
}

export default ManagementTable;

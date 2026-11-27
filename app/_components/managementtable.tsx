"use client";

import React, { useEffect, useState } from "react";
import Table, { Columnsprops, Rowprops } from "./table";

interface JsonProduct {
  id: string;
  Product_name: string;
  Quantity: string | number;
  Price: string | number;
}

interface ProductsApiResponse {
  status: "success" | "error";
  data?: JsonProduct[];
}

function ManagementTable() {
  const [rows, setRows] = useState<Rowprops[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const columns: Columnsprops[] = [
    { Header: "Product Name" },
    { Header: "Initial Stock Count" },
    { Header: "Price" },
  ];

  useEffect(() => {
    async function loadProducts() {
      try {
        setError(null);
        const res = await fetch("/api/products");
        if (!res.ok) {
          throw new Error(`Failed to fetch products (${res.status})`);
        }

        const result: ProductsApiResponse = await res.json();
        const items = Array.isArray(result.data) ? result.data : [];

        const mappedRows: Rowprops[] = items.map((item) => ({
          id: item.id,
          data: [
            item.Product_name,
            Number(item.Quantity),
            Number(item.Price).toLocaleString("en-US"),
          ],
        }));

        setRows(mappedRows);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not load products");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  if (loading) {
    return <div className="p-8 text-sm text-slate-500">Loading products...</div>;
  }

  if (error) {
    return <div className="p-8 text-sm text-red-600">{error}</div>;
  }

  return (
    <div>
      <Table columns={columns} rows={rows} />
    </div>
  );
}

export default ManagementTable;
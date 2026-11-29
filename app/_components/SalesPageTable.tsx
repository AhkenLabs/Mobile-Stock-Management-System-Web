"use client";

import React, { ChangeEvent, useEffect, useState } from "react";
import Table, { Columnsprops, Rowprops } from "./table";
import Button from "./button";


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

    case "Actions":
      return (<div className="flex justify-center items-center gap-2">
         <Button
                    type="submit"
                    width="w-[20px]"
                    text="Sell"
                    Height="h-5"
                  />
        <Button
            type="submit"
            width="w-[20px]"
            text="Return"
            Height="h-5"
          />
      </div>);

    default:
      return null;
  }
}

function SalesPageTable() {
  const [rows, setRows] = useState<Rowprops[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const activeColumns: ProductTableColumn[] = [
    { key: "Product_name", Header: "Product Name" },
    { key: "Current_Stock", Header: "Current Stock Count" },
    { key: "Price", Header: "Price" },
    { key: "Actions", Header: "Actions" },
  ];

  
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
        data: activeColumns.map((column) =>
          getCellValue(item, column.key),
        ),
      }));

      setRows(mappedRows);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load products");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []); 

  if (loading) {
    return (
      <div className="p-8 text-sm text-slate-500">Loading products...</div>
    );
  }

  if (error) {
    return <div className="p-8 text-sm text-red-600">{error}</div>;
  }
  return (
    <div>
      <Table columns={activeColumns} rows={rows} />
    </div>
  );
}

export default SalesPageTable;

"use client";

import React, { ChangeEvent, useEffect, useState } from "react";
import Table, { Columnsprops, Rowprops } from "./table";
import StockBadge from "./StockBadge";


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

    case "Status": {
  const status = item.Status ?? "In Stock";
  const styles =
    status === "Out of Stock"
      ? {
          backgroundColour: "bg-[#DB838333]",
          borderColour: "border-[#E42323]",
          textColour: "text-[#CB0000D6]",
        }
      : status === "Low Stock"
        ? {
             backgroundColour: "bg-[#EEF60033]",
          borderColour: "border-[#E42323]",
          textColour: "text-[#E42323]",
          }
        : {
            backgroundColour: "bg-[#0DFF3633]",
          borderColour: "border-[#03991C]",
          textColour: "text-[#03991C]",
          };

  return (
    <div className="flex justify-center items-center">
    <StockBadge
      text={status}
      borderColour={styles.borderColour}
      backgroundColour={styles.backgroundColour}
      textColour={styles.textColour}
    /></div>
  );
}

    default:
      return null;
  }
}

function HomePageTable() {
  const [rows, setRows] = useState<Rowprops[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const activeColumns: ProductTableColumn[] = [
    { key: "Product_name", Header: "Product Name" },
    { key: "Current_Stock", Header: "Current Stock Count" },
    { key: "Price", Header: "Price" },
    { key: "Status", Header: "Status" },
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

export default HomePageTable;

"use client";

import React, { ChangeEvent, useEffect, useState } from "react";
import Table, { Columnsprops, Rowprops } from "./table";
import Button from "./button";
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
  handleSell: (id: string) => void,
  handleReturn: (id: string) => void,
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
      return (
        <div className="flex justify-center items-center gap-2">
          <Button onClick={()=>handleSell(item.id)} type="button" width="w-[20px]" text="Sell" Height="h-5" />
          <Button onClick={()=>handleReturn(item.id)} backgroundColor="bg-transparent" HoverbackgroundColor = 'hover:bg-transparent' textColour="text-[#402bb5]" type="button" width="w-[20px]" text="Return" Height="h-5" />
        </div>
      );

    default:
      return null;
  }
}

function SalesPageTable() {
  const [rows, setRows] = useState<Rowprops[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // State : current product's id
  const [selectedProductId, setSelectedProductId] = useState<string | null>(
      null,
    );
  
// State: product which belongs to current id
  const [products,setProducts] = useState<JsonProduct[]>([])
  // pop-up open
  const [SellOpen,setSellOpen]=useState(false);
  const [ReturnOpen,setReturnOpen]=useState(false);
  
  // Sell and returning count state
  const [count,setCount] = useState("1")

  const activeColumns: ProductTableColumn[] = [
    { key: "Product_name", Header: "Product Name" },
    { key: "Current_Stock", Header: "Current Stock Count" },
    { key: "Price", Header: "Price" },
    { key: "Actions", Header: "Actions" },
  ];

  const handleSell = (id:string) =>{
    setSelectedProductId(id);
    setCount("1");
    setSellOpen(true);
  };

  const handleReturn = (id:string) =>{
    setSelectedProductId(id);
    setCount("1");
    setReturnOpen(true);
  };
  const CloseSell = () =>{
    setSelectedProductId(null);
    setSellOpen(false);
  };

  const CloseReturn = () =>{
    setSelectedProductId(null);
    setReturnOpen(false);
  };

   // Update count Input(Sell and return)
    const HandleCount = (event: ChangeEvent<HTMLInputElement>) => {
      setCount(event.target.value)
    };

    //  currently Selected Product 
  const selectedProduct = products.find((p) => p.id === selectedProductId);


  // sell function
async function HandleSellCount(event: React.FormEvent) {
  event.preventDefault();
  if (!selectedProductId || !selectedProduct) return;

  const sellQty = Number(count);
  const currentStock =
    selectedProduct.Current_Stock !== undefined
      ? Number(selectedProduct.Current_Stock)
      : Number(selectedProduct.Initial_Stock);

  if (!Number.isFinite(sellQty) || sellQty <= 0 || sellQty > currentStock) {
    return;
  }

  const updated_current_stock = currentStock - sellQty;

  const res = await fetch("/api/products", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: selectedProductId,
      Current_Stock: updated_current_stock,
    }),
  });

  if (!res.ok) {
    throw new Error(`Failed to sell product (${res.status})`);
  }

  CloseSell();
  await loadProducts();
}

// Return Function
async function HandleReturnCount(event: React.FormEvent) {
  event.preventDefault();
  if (!selectedProductId || !selectedProduct) return;

  const returnQty = Number(count);
  const currentStock =
    selectedProduct.Current_Stock !== undefined
      ? Number(selectedProduct.Current_Stock)
      : Number(selectedProduct.Initial_Stock);

  if (!Number.isFinite(returnQty) || returnQty <= 0) {
    return;
  }

  const updated_current_stock = currentStock + returnQty;

  const res = await fetch("/api/products", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: selectedProductId,
      Current_Stock: updated_current_stock,
    }),
  });

  if (!res.ok) {
    throw new Error(`Failed to return product (${res.status})`);
  }

  CloseReturn();
  await loadProducts();
}
  // LOAD THE PRODUCTS TO TABLE FROM JSON FILE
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
        data: activeColumns.map((column) => getCellValue(item, column.key, handleSell, handleReturn)),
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

      {SellOpen && selectedProduct &&(
        <form onSubmit={HandleSellCount}>
          <PopUp
            text="Confirm Sell"
            Title={`Sell ${selectedProduct.Product_name}`} 
            Instruction={`Available ${selectedProduct.Current_Stock}`}
            hidepopUp={CloseSell}
          >
            <InputBox type="number" width="w-[660px]" value={count} onChange={HandleCount}
                  label="Quantity to Sell"/>
          </PopUp>
        </form>
      )}

      {ReturnOpen && selectedProduct && (
        <form onSubmit={HandleReturnCount}>
          <PopUp
            text="Confirm Return"
            Title={`Return ${selectedProduct.Product_name}`}
            Instruction={`Available ${selectedProduct.Current_Stock}`}
            hidepopUp={CloseReturn}
          >
            <InputBox type="number" width="w-[660px]" value={count} onChange={HandleCount}
                  label="Quantity to Return"/>
            </PopUp>
        </form>
      )}
    </div>
    
  );
}

export default SalesPageTable;

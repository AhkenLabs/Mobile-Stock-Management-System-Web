import "server-only";
import { firestore } from "@/lib/firebase";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
} from "firebase/firestore";

// declaring the type of stock status
export type StockStatus = "Out of Stock" | "Low Stock" | "In Stock";

// Product type
export type Product = {
  id?: string;
  Product_name: string;
  Initial_Stock: number;
  Current_Stock?: number;
  Price: number;
  Status?: string;
};

const productsCollection = collection(firestore, "products");

export function getStockStatus(count: number): StockStatus {
  if (count <= 0) {
    return "Out of Stock";
  }
  if (count < 3) {
    return "Low Stock";
  }
  return "In Stock";
}

export function mapProductDoc(
  id: string,
  data: Record<string, unknown>,
): Product {
  const initialStock = Number(data.Initial_Stock ?? 0);
  const currentStock = Number(data.Current_Stock ?? initialStock);
  const price = Number(data.Price ?? 0);
  const status =
    typeof data.Status === "string" && data.Status.trim() !== ""
      ? data.Status
      : getStockStatus(currentStock);

  return {
    id,
    Product_name: String(data.Product_name ?? ""),
    Initial_Stock: initialStock,
    Current_Stock: currentStock,
    Price: price,
    Status: status,
  };
}

// Get all products
export async function getProducts(): Promise<Product[]> {
  try {
    const snapshot = await getDocs(productsCollection);
    return snapshot.docs.map((item) =>
      mapProductDoc(item.id, item.data() as Record<string, unknown>),
    );
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

// Create a product
export async function CreateProduct(input: Product): Promise<Product> {
  try {
    const name = input.Product_name?.trim() ?? "";
    const initialQty = Number(input.Initial_Stock);
    const price = Number(input.Price);

    if (
      !name ||
      input.Initial_Stock === undefined ||
      input.Initial_Stock === null ||
      Number.isNaN(initialQty) ||
      initialQty < 0 ||
      Number.isNaN(price) ||
      price <= 0
    ) {
      throw new Error("All fields are required and must be valid");
    }

    const currentQty =
      input.Current_Stock !== undefined && input.Current_Stock !== null
        ? Number(input.Current_Stock)
        : initialQty;

    const derivedStatus =
      input.Status && input.Status.trim() !== ""
        ? input.Status
        : getStockStatus(currentQty);

    const payload = {
      Product_name: name,
      Initial_Stock: initialQty,
      Current_Stock: currentQty,
      Price: price,
      Status: derivedStatus,
      CreatedAt: new Date().toISOString(),
    };

    const docRef = await addDoc(productsCollection, payload);
    const createdSnap = await getDoc(docRef);

    return createdSnap.exists()
      ? mapProductDoc(
          createdSnap.id,
          createdSnap.data() as Record<string, unknown>,
        )
      : {
          id: docRef.id,
          ...payload,
        };
  } catch (error) {
    console.error("Error in add new product:", error);
    throw new Error("Failed to add product");
  }
}

// Update an existing product
export async function update(input: Product): Promise<Product> {
  try {
    if (!input.id) {
      throw new Error("Product ID is required");
    }

    const productRef = doc(productsCollection, input.id);
    const productSnap = await getDoc(productRef);

    if (!productSnap.exists()) {
      throw new Error("Product not found");
    }

    const existingProduct = mapProductDoc(
      productSnap.id,
      productSnap.data() as Record<string, unknown>,
    );

    const updatedName =
      input.Product_name !== undefined && input.Product_name.trim() !== ""
        ? input.Product_name.trim()
        : existingProduct.Product_name;

    const prevInitial = Number(existingProduct.Initial_Stock ?? 0);
    const prevCurrent = Number(existingProduct.Current_Stock ?? prevInitial);

    const hasStockInput =
      input.Initial_Stock !== undefined &&
      input.Initial_Stock !== null &&
      String(input.Initial_Stock).trim() !== "";

    const addedStock = hasStockInput ? Number(input.Initial_Stock) : 0;
    const nextStock = prevCurrent + addedStock;
    const updatedInitial = hasStockInput ? nextStock : prevInitial;

    const updatedCurrent =
      input.Current_Stock !== undefined && input.Current_Stock !== null
        ? Number(input.Current_Stock)
        : nextStock;

    const hasNewPrice =
      input.Price !== undefined &&
      input.Price !== null &&
      String(input.Price).trim() !== "";

    const updatedPrice = hasNewPrice
      ? Number(input.Price)
      : existingProduct.Price;

    const updatedStatus =
      input.Status && input.Status.trim() !== ""
        ? input.Status
        : getStockStatus(updatedCurrent);

    const updatedFields = {
      Product_name: updatedName,
      Initial_Stock: updatedInitial,
      Current_Stock: updatedCurrent,
      Price: updatedPrice,
      Status: updatedStatus,
    };

    await updateDoc(productRef, updatedFields);

    const updatedSnap = await getDoc(productRef);
    return mapProductDoc(
      updatedSnap.id,
      updatedSnap.data() as Record<string, unknown>,
    );
  } catch (error) {
    console.error("Error in update product:", error);
    throw new Error("Failed to update product");
  }
}

// Delete a product by ID
export async function DeleteProduct(productId: string): Promise<Product> {
  try {
    if (!productId) {
      throw new Error("Product ID is required");
    }

    const productRef = doc(productsCollection, productId);
    const snapshot = await getDoc(productRef);

    if (!snapshot.exists()) {
      throw new Error("Product not found");
    }

    const deletedProduct = mapProductDoc(
      snapshot.id,
      snapshot.data() as Record<string, unknown>,
    );

    await deleteDoc(productRef);
    return deletedProduct;
  } catch (error) {
    console.error("Error in delete product:", error);
    throw new Error("Failed to delete product");
  }
}
import { Invoice } from "@shared/schema";

const STORAGE_KEY = "invoice-draft";

export function saveInvoiceToStorage(invoice: Invoice): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(invoice));
  } catch (error) {
    console.error("Failed to save invoice to localStorage:", error);
  }
}

export function loadInvoiceFromStorage(): Invoice | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved) as Invoice;
    }
  } catch (error) {
    console.error("Failed to load invoice from localStorage:", error);
  }
  return null;
}

export function clearInvoiceFromStorage(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Failed to clear invoice from localStorage:", error);
  }
}

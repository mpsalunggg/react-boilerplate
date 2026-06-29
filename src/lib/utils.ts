import { clsx, type ClassValue } from "clsx";
import { isAxiosError } from "axios";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getErrorMessage(
  error: unknown,
  fallback = "Terjadi kesalahan, coba lagi",
): string | null {
  if (!error) return null;
  if (isAxiosError(error)) return error.response?.data?.message ?? fallback;
  if (error instanceof Error) return error.message;
  return fallback;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

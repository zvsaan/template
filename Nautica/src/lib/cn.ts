import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/** Gabung class Tailwind dengan aman (menghapus konflik, mis. `p-2` vs `p-4`). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

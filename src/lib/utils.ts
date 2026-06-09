import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combina clases de Tailwind de forma segura, evitando conflictos
 * Ej: cn("px-2", "px-4") => "px-4" (la última prevalece)
 * @param inputs Clases a combinar
 * @returns string con clases combinadas
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

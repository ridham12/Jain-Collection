import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function unsplash(src: string, width = 1800) {
  return `${src}&w=${width}&q=78`;
}

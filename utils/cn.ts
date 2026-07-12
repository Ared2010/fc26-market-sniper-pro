import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Utility per unire classi Tailwind in modo sicuro, evitando conflitti. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

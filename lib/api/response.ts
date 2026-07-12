import { NextResponse } from 'next/server';
import type { ApiResponse } from '@/types/api';

/** Helper per costruire risposte API coerenti in tutta l'applicazione. */
export function apiSuccess<T>(data: T, status = 200) {
  return NextResponse.json<ApiResponse<T>>({ success: true, data }, { status });
}

export function apiError(code: string, message: string, status = 400, details?: unknown) {
  return NextResponse.json<ApiResponse<never>>(
    { success: false, error: { code, message, details } },
    { status }
  );
}

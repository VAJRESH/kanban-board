import { ApiResponse } from "../types/apiResponse";

export default async function handleFetch<T>(
  url: string,
  options?: RequestInit,
): Promise<ApiResponse<T>> {
  try {
    const res = await fetch(`${url}`, options);
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      return {
        success: false,
        message: errorData.message || `HTTP error! status: ${res.status}`,
        error: errorData.error || null,
      };
    }
    return await res.json();
  } catch (error: any) {
    return {
      success: false,
      message: "Network request failed",
      error: error.message || String(error),
    };
  }
}

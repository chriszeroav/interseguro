import type { Envelope } from "@/types/api";

export const post = async <T>(url: string, body: unknown): Promise<T> => {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const result: Envelope<T> = await response.json();

    if (!result.success || result.data === null) {
      throw new Error(result.error ?? "Error desconocido");
    }

    return result.data;
  } catch (error) {
    if (error instanceof Error) throw error;
    throw new Error("No se pudo conectar con el servidor.");
  }
};

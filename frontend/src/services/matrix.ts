import type { Matrix } from "@/types/api";

export const parseMatrixText = (text: string): Matrix => {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("El texto no es JSON válido.");
  }

  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error(
      "La matriz debe ser un arreglo de arreglos y no puede estar vacía.",
    );
  }

  const matrix = parsed as unknown[];

  let cols = -1;
  for (const row of matrix) {
    if (!Array.isArray(row) || row.length === 0) {
      throw new Error(
        "Cada fila debe ser un arreglo de números y no puede estar vacía.",
      );
    }
    if (cols === -1) cols = row.length;
    if (row.length !== cols) {
      throw new Error(
        "La matriz debe ser rectangular: todas las filas deben tener la misma longitud.",
      );
    }
    for (const value of row) {
      if (typeof value !== "number" || !Number.isFinite(value)) {
        throw new Error(
          "Todos los valores de la matriz deben ser números finitos.",
        );
      }
    }
  }

  return matrix as Matrix;
};

export const formatNumber = (value: number, decimals = 4): string => {
  if (!Number.isFinite(value)) return String(value);
  return parseFloat(value.toFixed(decimals)).toString();
};

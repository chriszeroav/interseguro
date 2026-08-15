import { post } from "@/services/http";
import type { Matrix, QRResult } from "@/types/api";

const GO_API = import.meta.env.VITE_GO_API_URL ?? "http://localhost:8080";

export const fetchQR = (matrix: Matrix): Promise<QRResult> =>
  post<QRResult>(`${GO_API}/matrix/qr`, { matrix });

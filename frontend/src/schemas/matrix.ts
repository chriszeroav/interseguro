import { z } from "zod";

import { toErrorMessage } from "@/lib/errors";
import { parseMatrixText } from "@/services/matrix";

export const matrixSchema = z.object({
  matrix: z
    .string()
    .min(1, "Ingresa una matriz.")
    .transform((text, ctx) => {
      try {
        return parseMatrixText(text);
      } catch (error) {
        ctx.addIssue({ code: "custom", message: toErrorMessage(error) });
        return z.NEVER;
      }
    }),
});

export type MatrixInput = z.input<typeof matrixSchema>;
export type MatrixFormValues = z.output<typeof matrixSchema>;

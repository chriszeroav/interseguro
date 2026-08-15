import type { Matrix } from "@/types/api";

export const EXAMPLES: { label: string; matrix: Matrix }[] = [
  {
    label: "3×2",
    matrix: [
      [1, 2],
      [3, 4],
      [5, 6],
    ],
  },
  {
    label: "3×3",
    matrix: [
      [12, -51, 4],
      [6, 167, -68],
      [-4, 24, -41],
    ],
  },
  {
    label: "Identidad",
    matrix: [
      [1, 0],
      [0, 1],
    ],
  },
];

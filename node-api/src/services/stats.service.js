const flatten = (matrix) => matrix.flat();

const roundTo = (value, decimals = 4) => Number(value.toFixed(decimals));

const validateMatrix = (matrix) => {
  if (!Array.isArray(matrix) || matrix.length === 0) {
    throw new Error(`Must be a non-empty matrix`);
  }
  const cols = matrix[0].length;
  for (const row of matrix) {
    if (!Array.isArray(row) || row.length !== cols) {
      throw new Error(`Must be rectangular`);
    }
  }
};

const isDiagonal = (matrix) => {
  const rows = matrix.length;
  const cols = matrix[0]?.length ?? 0;

  if (rows !== cols) return false;

  return matrix.every((row, i) =>
    row.every((value, j) => i === j || value === 0),
  );
};

const describeDiagonal = (qIsDiagonal, rIsDiagonal) => {
  if (qIsDiagonal && rIsDiagonal) return "ambas";
  if (qIsDiagonal) return "q";
  if (rIsDiagonal) return "r";
  return "ninguna";
};

export const analyze = ({ q, r }) => {
  validateMatrix(q);
  validateMatrix(r);

  const combined = [...flatten(q), ...flatten(r)];
  const sum = combined.reduce((acc, v) => acc + v, 0);

  return {
    max: roundTo(Math.max(...combined)),
    min: roundTo(Math.min(...combined)),
    average: roundTo(sum / combined.length),
    sum: roundTo(sum),
    diagonal: describeDiagonal(isDiagonal(q), isDiagonal(r)),
  };
};

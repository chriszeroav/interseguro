package algorithm

import (
	"errors"
	"math"
)

func GivensQR(matrix [][]float64) (q [][]float64, r [][]float64, err error) {
	rows := len(matrix)
	if rows == 0 {
		return nil, nil, errors.New("matrix cannot be empty")
	}
	cols := len(matrix[0])

	rFull := cloneMatrix(matrix)
	qFull := identityMatrix(rows)

	k := min(rows, cols)

	for col := 0; col < k; col++ {
		for row := rows - 1; row > col; row-- {
			if rFull[row][col] == 0 {
				continue
			}
			c, s := computeGivensCoefficients(rFull[row-1][col], rFull[row][col])
			applyGivensRotation(rFull, row-1, row, c, s)
			applyGivensRotationTransposed(qFull, row-1, row, c, s)
		}
	}

	q = truncateColumns(roundMatrix(qFull, 4), k)
	r = truncateRows(roundMatrix(rFull, 4), k)

	return q, r, nil
}

func computeGivensCoefficients(a, b float64) (c, s float64) {
	if b == 0 {
		return 1, 0
	}
	hyp := math.Hypot(a, b)
	return a / hyp, -b / hyp
}

func applyGivensRotation(m [][]float64, i, j int, c, s float64) {
	for col := range m[i] {
		temp := c*m[i][col] - s*m[j][col]
		m[j][col] = s*m[i][col] + c*m[j][col]
		m[i][col] = temp
	}
}

func applyGivensRotationTransposed(m [][]float64, i, j int, c, s float64) {
	for row := range m {
		temp := c*m[row][i] - s*m[row][j]
		m[row][j] = s*m[row][i] + c*m[row][j]
		m[row][i] = temp
	}
}

func cloneMatrix(matrix [][]float64) [][]float64 {
	clone := make([][]float64, len(matrix))
	for i, row := range matrix {
		clone[i] = make([]float64, len(row))
		copy(clone[i], row)
	}
	return clone
}

func identityMatrix(n int) [][]float64 {
	m := make([][]float64, n)
	for i := range m {
		m[i] = make([]float64, n)
		m[i][i] = 1
	}
	return m
}

func truncateColumns(matrix [][]float64, k int) [][]float64 {
	result := make([][]float64, len(matrix))
	for i, row := range matrix {
		result[i] = append([]float64{}, row[:k]...)
	}
	return result
}

func truncateRows(matrix [][]float64, k int) [][]float64 {
	return append([][]float64{}, matrix[:k]...)
}

func roundMatrix(matrix [][]float64, decimals int) [][]float64 {
	result := make([][]float64, len(matrix))
	for i, row := range matrix {
		result[i] = make([]float64, len(row))
		for j, val := range row {
			result[i][j] = roundTo(val, decimals)
		}
	}
	return result
}

func roundTo(val float64, decimals int) float64 {
	factor := math.Pow(10, float64(decimals))
	return math.Round(val*factor) / factor
}
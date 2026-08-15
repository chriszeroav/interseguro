package service

import (
	"errors"

	"go-api/internal/algorithm"
	"go-api/internal/model"
)

type QRService struct{}

func NewQRService() *QRService {
	return &QRService{}
}

func (s *QRService) ProcessMatrix(matrix [][]float64) (*model.QRResult, error) {
	if err := validateRectangular(matrix); err != nil {
		return nil, err
	}

	q, r, err := algorithm.GivensQR(matrix)
	if err != nil {
		return nil, err
	}

	return &model.QRResult{
		Q:        q,
		R:        r,
	}, nil
}

func validateRectangular(matrix [][]float64) error {
	if len(matrix) == 0 {
		return errors.New("matrix cannot be empty")
	}
	cols := len(matrix[0])
	for _, row := range matrix {
		if len(row) != cols {
			return errors.New("matrix must be rectangular")
		}
	}
	return nil
}

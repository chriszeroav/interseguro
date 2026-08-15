package handler

import (
	"github.com/gofiber/fiber/v2"

	"go-api/internal/model"
	"go-api/internal/service"
)

type MatrixHandler struct {
	qrService *service.QRService
}

func NewMatrixHandler(qrService *service.QRService) *MatrixHandler {
	return &MatrixHandler{qrService: qrService}
}

func (h *MatrixHandler) HandleQR(c *fiber.Ctx) error {
	var req model.MatrixRequest

	if err := c.BodyParser(&req); err != nil {
		return errorResponse(c, fiber.StatusBadRequest, "invalid request body")
	}

	result, err := h.qrService.ProcessMatrix(req.Matrix)
	if err != nil {
		return errorResponse(c, fiber.StatusUnprocessableEntity, err.Error())
	}

	return c.Status(fiber.StatusOK).JSON(model.Envelope{
		Success: true,
		Data:    result,
		Error:   nil,
	})
}

func errorResponse(c *fiber.Ctx, status int, message string) error {
	return c.Status(status).JSON(model.Envelope{
		Success: false,
		Data:    nil,
		Error:   &message,
	})
}

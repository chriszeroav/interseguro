package main

import (
	"log"
	"os"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"

	"go-api/internal/handler"
	"go-api/internal/service"
)

func main() {
	port := getEnv("PORT", "8080")

	qrService := service.NewQRService()
	matrixHandler := handler.NewMatrixHandler(qrService)

	app := fiber.New()

	app.Use(cors.New())

	app.Post("/matrix/qr", matrixHandler.HandleQR)

	log.Fatal(app.Listen(":" + port))
}

func getEnv(key, fallback string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return fallback
}

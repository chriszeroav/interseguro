package model

type MatrixRequest struct {
	Matrix [][]float64 `json:"matrix"`
}

type QRResult struct {
	Q        [][]float64 `json:"q"`
	R        [][]float64 `json:"r"`
}

type Envelope struct {
	Success bool        `json:"success"`
	Data    interface{} `json:"data"`
	Error   *string     `json:"error"`
}

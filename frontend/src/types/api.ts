export type Matrix = number[][]

export interface Envelope<T> {
  success: boolean
  data: T | null
  error: string | null
}

export interface QRResult {
  q: Matrix
  r: Matrix
}

export interface StatsResult {
  max: number
  min: number
  average: number
  sum: number
  diagonal: string
}

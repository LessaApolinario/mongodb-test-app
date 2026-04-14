import { Request, Response } from "express"
import { ErrorResponse } from "../../../core/@types/ErrorResponse"
import { ProductUseCase } from "../../../core/interfaces/usecases/ProductUseCase"
import { Product } from "../../../core/models/Product"

export class FetchProductsHandler {
  constructor(private productUseCase: ProductUseCase) {}

  async execute(req: Request, res: Response<Product[] | ErrorResponse>) {
    try {
      const products = await this.productUseCase.fetch()
      res.json(products)
    } catch (error) {
      console.error("Error fetching products:", error)
      res.status(500).json({ message: "Failed to fetch products" })
    }
  }
}

import { Request, Response } from "express"
import { ErrorResponse } from "../../../core/@types/ErrorResponse"
import { IdParams } from "../../../core/@types/IdParams"
import { ProductUseCase } from "../../../core/interfaces/usecases/ProductUseCase"
import { Product } from "../../../core/models/Product"

export class UpdateProductHandler {
  constructor(private productUseCase: ProductUseCase) {}

  async execute(
    req: Request<IdParams, {}, Partial<Product>>,
    res: Response<Product | ErrorResponse>,
  ) {
    try {
      const { id } = req.params
      const updates = req.body

      const product = await this.productUseCase.update(id, updates)

      if (!product) {
        res.status(404).json({ message: "Product not found" })
        return
      }

      res.json(product)
    } catch (error) {
      res.status(500).json({ message: "Failed to update product" })
    }
  }
}

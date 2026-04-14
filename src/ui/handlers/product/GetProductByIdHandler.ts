import { Request, Response } from "express"
import { ErrorResponse } from "../../../core/@types/ErrorResponse"
import { IdParams } from "../../../core/@types/IdParams"
import { ProductUseCase } from "../../../core/interfaces/usecases/ProductUseCase"
import { Product } from "../../../core/models/Product"

export class GetProductByIdHandler {
  constructor(private productUseCase: ProductUseCase) {}

  async execute(
    req: Request<IdParams>,
    res: Response<Product | ErrorResponse>,
  ) {
    try {
      const { id } = req.params

      const product = await this.productUseCase.getById(id)

      if (!product) {
        res.status(404).json({ message: "Product not found" })
        return
      }

      res.json(product)
    } catch (error) {
      res.status(500).json({ message: "Failed to get product" })
    }
  }
}

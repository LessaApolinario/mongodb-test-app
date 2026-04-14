import { Request, Response } from "express"
import { ErrorResponse } from "../../../core/@types/ErrorResponse"
import { ProductUseCase } from "../../../core/interfaces/usecases/ProductUseCase"
import { Product } from "../../../core/models/Product"
import { CreateProductRequest } from "../../../core/@types/request/CreateProductRequest"

export class CreateProductHandler {
  constructor(private productUseCase: ProductUseCase) {}

  async execute(
    req: Request<{}, {}, CreateProductRequest>,
    res: Response<Product | ErrorResponse>,
  ) {
    try {
      if (!req.body.name) {
        return res.status(400).json({ message: "Name and price are required" })
      }

      if (!req.body.price) {
        return res.status(400).json({ message: "Name and price are required" })
      }

      const product = await this.productUseCase.create(req.body)
      res.status(201).json(product)
    } catch (error) {
      console.error("Error creating product:", error)
      res.status(500).json({ message: "Failed to create product" })
    }
  }
}

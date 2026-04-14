import { Request, Response } from "express"
import { ErrorResponse } from "../../../core/@types/ErrorResponse"
import { IdParams } from "../../../core/@types/IdParams"
import { ProductUseCase } from "../../../core/interfaces/usecases/ProductUseCase"

export class RemoveProductHandler {
  constructor(private productUseCase: ProductUseCase) {}

  async execute(req: Request<IdParams>, res: Response<ErrorResponse>) {
    try {
      const { id } = req.params

      await this.productUseCase.remove(id)

      res.status(204).send()
    } catch (error) {
      res.status(500).json({ message: "Failed to remove product" })
    }
  }
}

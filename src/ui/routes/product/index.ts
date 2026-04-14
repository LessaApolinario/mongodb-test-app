import { Router } from "express"
import { ProductUseCase } from "../../../core/interfaces/usecases/ProductUseCase"
import { CreateProductHandler } from "../../handlers/product/CreateProductHandler"
import { FetchProductsHandler } from "../../handlers/product/FetchProductsHandler"
import { GetProductByIdHandler } from "../../handlers/product/GetProductByIdHandler"
import { RemoveProductHandler } from "../../handlers/product/RemoveProductHandler"
import { UpdateProductHandler } from "../../handlers/product/UpdateProductHandler"

export function loadProductRoutes(productUseCase: ProductUseCase) {
  const router = Router()

  const createProductHandler = new CreateProductHandler(productUseCase)
  const fetchProductsHandler = new FetchProductsHandler(productUseCase)
  const getProductByIdHandler = new GetProductByIdHandler(productUseCase)
  const updateProductHandler = new UpdateProductHandler(productUseCase)
  const removeProductHandler = new RemoveProductHandler(productUseCase)

  router.post("/", createProductHandler.execute.bind(createProductHandler))
  router.get("/", fetchProductsHandler.execute.bind(fetchProductsHandler))
  router.get("/:id", getProductByIdHandler.execute.bind(getProductByIdHandler))
  router.put("/:id", updateProductHandler.execute.bind(updateProductHandler))
  router.delete("/:id", removeProductHandler.execute.bind(removeProductHandler))

  return router
}

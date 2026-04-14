import { Router } from "express"
import { ServerDIContainer } from "../dicontainer/ServerDIContainer"
import { loadProductRoutes } from "./product"

const productUseCase = ServerDIContainer.getProductUseCase()

export function loadRoutes() {
  const routes = Router()

  routes.use("/product", loadProductRoutes(productUseCase))

  return routes
}

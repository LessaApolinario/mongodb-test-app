import { ProductService } from "../../core/services/ProductService"
import { ProductMongoRepository } from "../../db/mongo/product"

export const ServerDIContainer = {
  getProductUseCase: () => new ProductService(new ProductMongoRepository()),
}

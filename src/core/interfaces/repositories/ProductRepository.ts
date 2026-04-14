import { CreateProductRequest } from "../../@types/request/CreateProductRequest"
import { Product } from "../../models/Product"

export abstract class ProductRepository {
  abstract create(product: CreateProductRequest): Promise<Product>
  abstract fetch(): Promise<Product[]>
  abstract getById(id: string): Promise<Product | null>
  abstract update(
    id: string,
    product: Partial<Product>,
  ): Promise<Product | null>
  abstract remove(id: string): Promise<void>
}

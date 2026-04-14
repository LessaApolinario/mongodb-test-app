import { ProductRepository } from "../interfaces/repositories/ProductRepository"
import { ProductUseCase } from "../interfaces/usecases/ProductUseCase"
import { Product } from "../models/Product"

export class ProductService extends ProductUseCase {
  constructor(private productRepository: ProductRepository) {
    super()
  }

  create(product: Product): Promise<Product> {
    return this.productRepository.create(product)
  }

  fetch(): Promise<Product[]> {
    return this.productRepository.fetch()
  }

  getById(id: string): Promise<Product | null> {
    return this.productRepository.getById(id)
  }

  update(id: string, product: Partial<Product>): Promise<Product | null> {
    return this.productRepository.update(id, product)
  }

  remove(id: string): Promise<void> {
    return this.productRepository.remove(id)
  }
}

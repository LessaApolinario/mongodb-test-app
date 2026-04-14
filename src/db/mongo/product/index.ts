import { CreateProductRequest } from "../../../core/@types/request/CreateProductRequest"
import { ProductRepository } from "../../../core/interfaces/repositories/ProductRepository"
import { ProductMapper } from "../../../core/mappers/ProductMapper"
import { Product } from "../../../core/models/Product"
import { BaseMongoRepository } from "../BaseMongoRepository"

export class ProductMongoRepository
  extends BaseMongoRepository
  implements ProductRepository
{
  async create(product: CreateProductRequest): Promise<Product> {
    const collection = this.db.collection("products")
    const result = await collection.insertOne(product)
    return { ...product, id: result.insertedId.toString() }
  }

  async fetch(): Promise<Product[]> {
    const collection = this.db.collection("products")
    const found = await collection.find().toArray()

    return found
      .map((doc) => ProductMapper.toEntity(doc)!)
      .filter((product): product is Product => product !== null)
  }

  async getById(id: string): Promise<Product | null> {
    const collection = this.db.collection("products")
    const found = await collection.findOne({ id })
    return ProductMapper.toEntity(found)
  }

  async update(id: string, product: Partial<Product>): Promise<Product | null> {
    const collection = this.db.collection("products")
    const result = await collection.updateOne({ id }, { $set: product })
    return result.modifiedCount > 0 ? ProductMapper.toEntity(product) : null
  }

  async remove(id: string): Promise<void> {
    const collection = this.db.collection("products")
    await collection.deleteOne({ id })
  }
}

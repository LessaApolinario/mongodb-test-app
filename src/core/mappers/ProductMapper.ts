import { Document } from "mongodb"
import { Product } from "../models/Product"

export class ProductMapper {
  static toEntity(document: Document | null): Product | null {
    if (!document) {
      return null
    }

    return {
      id: document._id.toString(),
      name: document.name,
      price: document.price,
      description: document.description,
      createdAt: document.createdAt ? document.createdAt : undefined,
      updatedAt: document.updatedAt ? document.updatedAt : undefined,
    }
  }

  static toDocument(product: Product): Document {
    return {
      name: product.name,
      price: product.price,
      description: product.description,
    }
  }
}

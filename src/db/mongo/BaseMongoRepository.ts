import { Db, MongoClient } from "mongodb"
import { env } from "../../core/utils/env"

export class BaseMongoRepository {
  private _db: Db
  private _client: MongoClient

  constructor() {
    this._client = new MongoClient(env.MONGO_URL)
    this._db = this._client.db(env.MONGO_DATABASE)
  }

  async connect() {
    await this._client.connect()
  }

  async disconnect() {
    await this._client.close()
  }

  get db() {
    return this._db
  }

  get client() {
    return this._client
  }
}

//import { DocumentNotFoundError } from "../../utils/errors.js";
import { IProducts } from "./interface.js";
// import { UserModel } from './model.js';

export class ProductsManager {
  static async getByQuery(_query: Partial<IProducts>, _step: number, _limit?: number,) {
    //TODO: NEO4J REQUESTS
  }

  static async getCount(_query: Partial<IProducts>) {
    //TODO: NEO4J REQUESTS
  }

  static async getById(_id: string) {
    //TODO: NEO4J REQUESTS
  }

  static async createOne(_body: IProducts) {
    //TODO: NEO4J REQUESTS
  }

  static async updateOne(_id: string, _update: Partial<IProducts>) {
    //TODO: NEO4J REQUESTS
  }

  static async deleteOne(_id: string) {
    //TODO: NEO4J REQUESTS
  }
}

import { Response } from "express";
import { TypedRequest } from "../../utils/zod.js";
import { ProductsManager } from "./manager.js";
import {
  createOneRequestSchema,
  deleteOneRequestSchema,
  getByIdRequestSchema,
  getByQueryRequestSchema,
  getCountRequestSchema,
  updateOneRequestSchema,
} from "./validator.schema.js";

export class ProductsController {
  static async getByQuery(
    req: TypedRequest<typeof getByQueryRequestSchema>,
    res: Response,
  ) {
    const { step, limit, ...query } = req.query;

    res.json(await ProductsManager.getByQuery(query, step, limit));
  }

  static async getCount(
    req: TypedRequest<typeof getCountRequestSchema>,
    res: Response,
  ) {
    res.json(await ProductsManager.getCount(req.query));
  }

  static async getById(
    req: TypedRequest<typeof getByIdRequestSchema>,
    res: Response,
  ) {
    res.json(await ProductsManager.getById(req.params.id));
  }

  static async createOne(
    req: TypedRequest<typeof createOneRequestSchema>,
    res: Response,
  ) {
    res.json(await ProductsManager.createOne(req.body));
  }

  static async updateOne(
    req: TypedRequest<typeof updateOneRequestSchema>,
    res: Response,
  ) {
    res.json(await ProductsManager.updateOne(req.params.id, req.body));
  }

  static async deleteOne(
    req: TypedRequest<typeof deleteOneRequestSchema>,
    res: Response,
  ) {
    res.json(await ProductsManager.deleteOne(req.params.id));
  }
}

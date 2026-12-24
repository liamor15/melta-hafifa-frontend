import { Response } from "express";
import { TypedRequest } from "../../utils/zod.js";
import { UsersManager } from "./manager.js";
import {
  createOneRequestSchema,
  deleteOneRequestSchema,
  getByIdRequestSchema,
  getByQueryRequestSchema,
  getCountRequestSchema,
  updateOneRequestSchema,
} from "./validator.schema.js";

export class UsersController {
  static async getByQuery(
    req: TypedRequest<typeof getByQueryRequestSchema>,
    res: Response,
  ) {
    const { step, limit, ...query } = req.query;

    res.json(await UsersManager.getByQuery(query, step, limit));
  }

  static async getCount(
    req: TypedRequest<typeof getCountRequestSchema>,
    res: Response,
  ) {
    res.json(await UsersManager.getCount(req.query));
  }

  static async getById(
    req: TypedRequest<typeof getByIdRequestSchema>,
    res: Response,
  ) {
    res.json(await UsersManager.getById(req.params.id));
  }

  static async createOne(
    req: TypedRequest<typeof createOneRequestSchema>,
    res: Response,
  ) {
    res.json(await UsersManager.createOne(req.body));
  }

  static async updateOne(
    req: TypedRequest<typeof updateOneRequestSchema>,
    res: Response,
  ) {
    res.json(await UsersManager.updateOne(req.params.id, req.body));
  }

  static async deleteOne(
    req: TypedRequest<typeof deleteOneRequestSchema>,
    res: Response,
  ) {
    res.json(await UsersManager.deleteOne(req.params.id));
  }
}

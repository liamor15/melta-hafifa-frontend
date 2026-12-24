import { Response } from "express";
import { TypedRequest } from "../../utils/zod.js";
import { UnitsManager } from "./manager.js";
import {
getAllRequestSchema,
getByIdRequestSchema,
createOneRequestSchema,
updateOneRequestSchema,
deleteOneRequestSchema,
} from "./validator.schema.js";

export class UnitsController {
  static async getAllUnits(
    _req: TypedRequest<typeof getAllRequestSchema>,
    res: Response,
  ) {
    res.json(await UnitsManager.getAll());
  }


  static async getById(
    req: TypedRequest<typeof getByIdRequestSchema>,
    res: Response,
  ) {
    res.json(await UnitsManager.getById(req.params.id));
  }

  static async createOne(
    req: TypedRequest<typeof createOneRequestSchema>,
    res: Response,
  ) {
    res.json(await UnitsManager.createOne(req.body));
  }

  static async updateOne(
    req: TypedRequest<typeof updateOneRequestSchema>,
    res: Response,
  ) {
    res.json(await UnitsManager.updateOne(req.params.id, req.body));
  }

  static async deleteOne(
    req: TypedRequest<typeof deleteOneRequestSchema>,
    res: Response,
  ) {
    res.json(await UnitsManager.deleteOne(req.params.id));
  }
}

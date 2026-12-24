import { Router } from 'express';
import { validateRequest, wrapController } from '../../utils/express/wrappers.js';
import { UnitsController } from './controller.js';
import { getAllRequestSchema, getByIdRequestSchema, createOneRequestSchema, updateOneRequestSchema, deleteOneRequestSchema, } from './validator.schema.js';
export const unitRouter = Router();
unitRouter.get('/', validateRequest(getAllRequestSchema), wrapController(UnitsController.getAllUnits));
unitRouter.get('/:id', validateRequest(getByIdRequestSchema), wrapController(UnitsController.getById));
unitRouter.post('/', validateRequest(createOneRequestSchema), wrapController(UnitsController.createOne));
unitRouter.put('/:id', validateRequest(updateOneRequestSchema), wrapController(UnitsController.updateOne));
unitRouter.delete('/:id', validateRequest(deleteOneRequestSchema), wrapController(UnitsController.deleteOne));
//# sourceMappingURL=router.js.map
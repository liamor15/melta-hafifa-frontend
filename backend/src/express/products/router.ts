import { Router } from 'express';
import { validateRequest, wrapController } from '../../utils/express/wrappers.js';
import { ProductsController } from './controller.js';
import {
    createOneRequestSchema,
    deleteOneRequestSchema,
    getByIdRequestSchema,
    getByQueryRequestSchema,
    getCountRequestSchema,
    updateOneRequestSchema,
} from './validator.schema.js';

export const productsRouter = Router();

productsRouter.get('/', validateRequest(getByQueryRequestSchema), wrapController(ProductsController.getByQuery));

productsRouter.get('/count', validateRequest(getCountRequestSchema), wrapController(ProductsController.getCount));

productsRouter.get('/:id', validateRequest(getByIdRequestSchema), wrapController(ProductsController.getById));

productsRouter.post('/', validateRequest(createOneRequestSchema), wrapController(ProductsController.createOne));

productsRouter.put('/:id', validateRequest(updateOneRequestSchema), wrapController(ProductsController.updateOne));

productsRouter.delete('/:id', validateRequest(deleteOneRequestSchema), wrapController(ProductsController.deleteOne));

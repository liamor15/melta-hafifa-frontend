import z from 'zod';
import { ServiceError } from '../errors.js';
export const errorMiddleware = (error, _req, res, next) => {
    if (error instanceof z.ZodError) {
        res.status(400).send({
            type: error.name,
            message: z.prettifyError(error),
        });
    }
    else if (error instanceof ServiceError) {
        res.status(error.code).send({
            type: error.name,
            message: error.message,
        });
    }
    else {
        res.status(500).send({
            type: error.name,
            message: error.message,
        });
    }
    next();
};
//# sourceMappingURL=error.js.map
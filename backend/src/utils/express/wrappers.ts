import { NextFunction, Request, Response } from 'express';
import z from 'zod';
import { TypedRequest } from '../zod.js';

export const wrapMiddleware = (func: (req: Request, res?: Response) => Promise<void>) => {
    return (req: Request, res: Response, next: NextFunction) => {
        func(req, res)
            .then(() => next())
            .catch(next);
    };
};

export const validateRequest = (schema: z.ZodObject) => {
    return wrapMiddleware(async (req: Request) => {
        const { body, query, params } = req;
        const { body: parsedBody, query: parsedQuery, params: parsedParams } = await schema.parseAsync({ body, query, params });

        req.body = parsedBody;
        req.query = parsedQuery as Request['query'];
        req.params = parsedParams as Request['params'];
    });
};

export const wrapController = (func: (req: TypedRequest<any>, res: Response, next?: NextFunction) => Promise<void>) => {
    return (req: Request, res: Response, next: NextFunction) => {
        func(req, res, next).catch(next);
    };
};

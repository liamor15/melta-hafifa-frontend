export const wrapMiddleware = (func) => {
    return (req, res, next) => {
        func(req, res)
            .then(() => next())
            .catch(next);
    };
};
export const validateRequest = (schema) => {
    return wrapMiddleware(async (req) => {
        const { body, query, params } = req;
        const { body: parsedBody, query: parsedQuery, params: parsedParams } = await schema.parseAsync({ body, query, params });
        req.body = parsedBody;
        req.query = parsedQuery;
        req.params = parsedParams;
    });
};
export const wrapController = (func) => {
    return (req, res, next) => {
        func(req, res, next).catch(next);
    };
};
//# sourceMappingURL=wrappers.js.map
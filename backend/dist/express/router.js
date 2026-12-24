import { Router } from 'express';
import { usersRouter } from "./users/router.js";
import { unitRouter } from './units/router.js';
export const appRouter = Router();
appRouter.use('/api/users', usersRouter);
appRouter.use('/api/units', unitRouter);
appRouter.use(['/isAlive', '/isalive', '/health'], (_req, res) => {
    res.status(200).send('alive');
});
appRouter.use('*', (_req, res) => {
    res.status(404).send('Invalid Route');
});
//# sourceMappingURL=router.js.map
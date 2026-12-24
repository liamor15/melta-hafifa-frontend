import { UsersManager } from "./manager.js";
export class UsersController {
    static async getByQuery(req, res) {
        const { step, limit, ...query } = req.query;
        res.json(await UsersManager.getByQuery(query, step, limit));
    }
    static async getCount(req, res) {
        res.json(await UsersManager.getCount(req.query));
    }
    static async getById(req, res) {
        res.json(await UsersManager.getById(req.params.id));
    }
    static async createOne(req, res) {
        res.json(await UsersManager.createOne(req.body));
    }
    static async updateOne(req, res) {
        res.json(await UsersManager.updateOne(req.params.id, req.body));
    }
    static async deleteOne(req, res) {
        res.json(await UsersManager.deleteOne(req.params.id));
    }
}
//# sourceMappingURL=controller.js.map
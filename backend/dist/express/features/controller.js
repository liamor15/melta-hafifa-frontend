import { FeaturesManager } from './manager.js';
export class FeaturesController {
    static async getByQuery(req, res) {
        const { step, limit, ...query } = req.query;
        res.json(await FeaturesManager.getByQuery(query, step, limit));
    }
    static async getCount(req, res) {
        res.json(await FeaturesManager.getCount(req.query));
    }
    static async getById(req, res) {
        res.json(await FeaturesManager.getById(req.params.id));
    }
    static async createOne(req, res) {
        res.json(await FeaturesManager.createOne(req.body));
    }
    static async updateOne(req, res) {
        res.json(await FeaturesManager.updateOne(req.params.id, req.body));
    }
    static async deleteOne(req, res) {
        res.json(await FeaturesManager.deleteOne(req.params.id));
    }
}
//# sourceMappingURL=controller.js.map
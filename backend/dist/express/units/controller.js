import { UnitsManager } from "./manager.js";
export class UnitsController {
    static async getAllUnits(_req, res) {
        res.json(await UnitsManager.getAll());
    }
    static async getById(req, res) {
        res.json(await UnitsManager.getById(req.params.id));
    }
    static async createOne(req, res) {
        res.json(await UnitsManager.createOne(req.body));
    }
    static async updateOne(req, res) {
        res.json(await UnitsManager.updateOne(req.params.id, req.body));
    }
    static async deleteOne(req, res) {
        res.json(await UnitsManager.deleteOne(req.params.id));
    }
}
//# sourceMappingURL=controller.js.map
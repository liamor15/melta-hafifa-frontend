import { DocumentNotFoundError } from '../../utils/errors.js';
import { FeaturesModel } from './model.js';
export class FeaturesManager {
    static async getByQuery(query, step, limit) {
        return FeaturesModel.find(query, {}, limit ? { limit, skip: limit * step } : {})
            .lean()
            .exec();
    }
    static async getCount(query) {
        return FeaturesModel.countDocuments(query).lean().exec();
    }
    static async getById(id) {
        return FeaturesModel.findById(id).orFail(new DocumentNotFoundError(id)).lean().exec();
    }
    static async createOne(body) {
        return FeaturesModel.create(body);
    }
    static async updateOne(id, update) {
        return FeaturesModel.findByIdAndUpdate(id, update, { new: true }).orFail(new DocumentNotFoundError(id)).lean().exec();
    }
    static async deleteOne(id) {
        return FeaturesModel.findByIdAndDelete(id).orFail(new DocumentNotFoundError(id)).lean().exec();
    }
}
//# sourceMappingURL=manager.js.map
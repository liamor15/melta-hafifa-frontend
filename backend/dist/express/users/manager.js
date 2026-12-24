import { DocumentNotFoundError } from '../../utils/errors.js';
import { UserModel } from './model.js';
export class UsersManager {
    static async getByQuery(query, step, limit) {
        return UserModel.find(query, {}, limit ? { limit, skip: limit * step } : {})
            .lean()
            .exec();
    }
    static async getCount(query) {
        return UserModel.countDocuments(query).lean().exec();
    }
    static async getById(id) {
        return UserModel.findById(id).orFail(new DocumentNotFoundError(id)).lean().exec();
    }
    static async createOne(body) {
        return UserModel.create(body);
    }
    static async updateOne(id, update) {
        return UserModel.findByIdAndUpdate(id, update, { new: true }).orFail(new DocumentNotFoundError(id)).lean().exec();
    }
    static async deleteOne(id) {
        return UserModel.findByIdAndDelete(id).orFail(new DocumentNotFoundError(id)).lean().exec();
    }
}
//# sourceMappingURL=manager.js.map
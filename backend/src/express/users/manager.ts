import { DocumentNotFoundError } from '../../utils/errors.js';
import { IUsers } from './interface.js';
import { UserModel } from './model.js';

export class UsersManager {
    static async getByQuery(query: Partial<IUsers>, step: number, limit?: number) {
        return UserModel.find(query, {}, limit ? { limit, skip: limit * step } : {})
            .lean()
            .exec();
    }

    static async getCount(query: Partial<IUsers>) {
        return UserModel.countDocuments(query).lean().exec();
    }

    static async getById(id: string) {
        return UserModel.findById(id).orFail(new DocumentNotFoundError(id)).lean().exec();
    }

    static async createOne(body: IUsers) {
        return UserModel.create(body);
    }

    static async updateOne(id: string, update: Partial<IUsers>) {
        return UserModel.findByIdAndUpdate(id, update, { new: true }).orFail(new DocumentNotFoundError(id)).lean().exec();
    }

    static async deleteOne(id: string) {
        return UserModel.findByIdAndDelete(id).orFail(new DocumentNotFoundError(id)).lean().exec();
    }
}

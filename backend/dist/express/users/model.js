import mongoose from 'mongoose';
import { config } from '../../config.js';
const UsersSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: true,
    },
}, {
    versionKey: false,
});
export const UserModel = mongoose.model(config.mongo.usersCollectionName, UsersSchema);
//# sourceMappingURL=model.js.map
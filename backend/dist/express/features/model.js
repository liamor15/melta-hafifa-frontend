import mongoose from 'mongoose';
import { config } from '../../config.js';
const FeaturesSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    age: {
        type: Number,
    },
}, {
    versionKey: false,
});
export const FeaturesModel = mongoose.model(config.mongo.featuresCollectionName, FeaturesSchema);
//# sourceMappingURL=model.js.map
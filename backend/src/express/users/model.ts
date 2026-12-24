import mongoose from "mongoose";
import { config } from "../../config.js";
import { IUsers } from "./interface.js";

const UsersSchema = new mongoose.Schema<IUsers>(
  {
    userName: {
      type: String,
      required: true,
    },

    password: {
      type: String,
      required: true,
    },
    firstName: {
      type: String,
      required: false,
    },
    lastName: {
      type: String,
      required: false,
    },
    age: {
      type: Number,
      required: false,
    },
    birthdate: {
      type: Date,
      required: false,
    },
  },
  {
    versionKey: false,
  },
);

export const UserModel = mongoose.model<IUsers>(
  config.mongo.usersCollectionName,
  UsersSchema,
);


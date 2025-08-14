import mongoose, { Model } from "mongoose";

// Define TypeScript interface for a User
export interface IUser extends mongoose.Document {
  _id: string;
  name: string;
  email: string;
  password: string;
  status: string;
}

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    required: true,
  }
});

export const User:Model<IUser> = mongoose.models?.User || mongoose.model('User', UserSchema);
export default User;
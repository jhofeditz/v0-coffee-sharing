import mongoose, { Model } from "mongoose";

// Define TypeScript interface for a Purchase
export interface IPurchase extends mongoose.Document {
  _id: string;
  coffee: string;
  shop: string;
  cost: number;
  paidBy: string;
  date: Date;
}

const PurchaseSchema = new mongoose.Schema({
  coffee: {
    type: String,
    required: true,
  },
  shop: {
    type: String,
    required: true,
  },
  cost: {
    type: Number,
    required: true,
  },
  paidBy: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  }

});

export const Purchase:Model<IPurchase> = mongoose.models?.Purchase || mongoose.model('Purchase', PurchaseSchema);
export default Purchase;
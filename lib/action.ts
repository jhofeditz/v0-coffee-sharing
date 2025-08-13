'use server'

import Purchase from "@/models/PurchaseModel";
import { revalidatePath } from "next/cache";
import { connectToMongoDB } from "@/lib/mongo";

export const createPurchase = async (formData: FormData) => {
    try {
        await connectToMongoDB();

        // Creating a new purchase using Purchase model
        const newPurchase = await Purchase.create(formData);
        // Saving the new purchase
        newPurchase.save();
        // Triggering revalidation of the specified path ("/")
        revalidatePath("/");
        // Returning the string representation of the new purchase
        return newPurchase.toString();
    } catch (error) {
        console.log(error);
        return {message: 'error creating purchase'};
    }
};


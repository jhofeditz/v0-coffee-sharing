'use server'
import Purchase from "@/models/PurchaseModel";
import User from "@/models/UserModel";
import { revalidatePath } from "next/cache";
import { connectToMongoDB } from "@/lib/mongo";

export const createPurchase = async (prevState: any, formData: FormData) => {
    try {
        await connectToMongoDB();

        const purchase = {
            id: Date.now().toString(),
            coffee: formData.get("coffee"),
            shop: formData.get("shop"),
            cost: Number.parseFloat(formData.get("cost") as string),
            paidBy: formData.get("paidBy"),
            date: new Date().toISOString().split("T")[0],
        }

        // Creating a new purchase using Purchase model
        const newPurchase = await Purchase.create(purchase);
        // Saving the new purchase
        newPurchase.save();
        // Triggering revalidation of the specified path ("/")
        revalidatePath("/");
        return { successMsg: `${newPurchase.coffee} from ${newPurchase.shop} has been recorded.`, error: '' };
    } catch (error) {
        console.error(error);
        return { successMsg: '', errorMsg: `error creating purchase: ${error}` };
    }
};

export const createFriend = async (prevState: any, formData: FormData) => {
    const email = formData.get('email') as string;
    if (!email ) {
        return { successMsg: '', errorMsg: `Please enter a valid email address` };
    }

    // Check if friend already exists
    if (await User.findOne({ email: email.toLowerCase() })) {
        return { successMsg: '', errorMsg: `This person is already in your coffee group` };
    }

    const username = email.split("@")[0];
    const name = username.charAt(0).toUpperCase() + username.slice(1);
    const friendObj = {
        name: name,
        email: email,
        // Random 5 char password for demo purposes
        password: (Math.random() + 1).toString(36).slice(-5),
        status: "active",
    }
    const friend = new User(friendObj)
    try {
        await connectToMongoDB();
        // Creating a new friend using User model
        const newFriend = await User.create(friend);
        // Saving the new friend
        newFriend.save();
        // Triggering revalidation of the specified path ("/")
        revalidatePath("/");
        return { successMsg: `Added ${newFriend.email} with the password "${newFriend.password}" to your coffee group`, errorMsg: '' };
    } catch (error) {
        console.error(error);
        return { successMsg: '', errorMsg: `error creating friend: ${error}` };
    }
};

export const removeFriend = async (email: string) => {
    if (!email) {
        return { successMsg: '', errorMsg: `Please enter a valid email address` };
    }
    try {
        await connectToMongoDB();
        // Find and remove the friend by email
        const result = await User.deleteOne({ email: email.toLowerCase() });
        if (result.deletedCount === 0) {
            return { successMsg: '', errorMsg: `No friend found with email ${email}` };
        }
        // Triggering revalidation of the specified path ("/")
        revalidatePath("/");
        return { successMsg: `Removed ${email} from your coffee group`, errorMsg: '' };
    } catch (error) {
        console.error(error);
        return { successMsg: '', errorMsg: `error removing friend: ${error}` };
    }
}   
export const login = async (prevState: any, formData: FormData) => {
    try {
        await connectToMongoDB();
        // login as user
        const user = await User.findOne({ email: formData.get('email'), password: formData.get('password') })
        if (user) {
            return { email: user.email, errorMsg: '' };
        }
        return { email: '', errorMsg: 'user not found' };
    } catch (error) {
        return { email: '', errorMsg: `Login error: ${error}` };
    }
}
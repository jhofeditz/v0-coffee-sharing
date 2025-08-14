import { connectToMongoDB } from "@/lib/mongo";
import User from "@/models/UserModel";

export async function GET(request: Request) {
    try {
        await connectToMongoDB();
        const result = await User.find();
        return Response.json(result)
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

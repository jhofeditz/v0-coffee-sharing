import { connectToMongoDB } from "@/lib/mongo";
import Purchase from "@/models/PurchaseModel";

export async function GET(request: Request) {
    try {
        await connectToMongoDB();
        const result = await Purchase.find();
        return Response.json(result)
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

export async function POST(request: Request) {
    try {
        await connectToMongoDB();
        const result = await Purchase.find();
        return Response.json(result)
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}
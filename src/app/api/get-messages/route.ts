import dbConnect from "@/lib/dbConnect";
import { UserModel } from "@/model/User";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import mongoose from "mongoose";

export async function GET(request: Request) {
    await dbConnect();
    const session = await getServerSession(authOptions);
    const currentUser = session?.user;
    if (!currentUser || !session) {
        return Response.json(
            { success: false, message: "Not Authenticated" },
            { status: 401 });
    }
    const userId = new mongoose.Types.ObjectId(currentUser._id);

    // Need to Understand more on aggregation pipeline
    try {
        const user = await UserModel.aggregate([
            { $match: { _id: userId } },
            { $unwind: "$messages" },
            { $sort: { "messages.createdAt": -1 } },
            {
                $group: {
                    _id: "$_id",
                    messages: { $push: "$messages" }
                }
            },
        ]);
        console.log(user);
        if (!user || user.length === 0) {
            return Response.json(
                { success: false, message: "No messages found for user" },
                { status: 404 }
            );
        }

        return Response.json(
            {
                success: true,
                messages: user[0].messages
            },
            { status: 200 }
        );

    } catch (error) {
        console.error(error);
        return Response.json(
            { success: false, message: "Failed to retrieve messages" },
            { status: 500 }
        );
    }
}
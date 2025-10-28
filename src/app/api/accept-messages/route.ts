import dbConnect from "@/lib/dbConnect";
import { UserModel } from "@/model/User";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import mongoose from "mongoose";


export async function POST(request: Request) {
    await dbConnect();
    const session = await getServerSession(authOptions);
    const user = session?.user;
    if (!user || !session) {
        return Response.json(
            { success: false, message: "Not Authenticated" },
            { status: 401 });
    }

    const userId = new mongoose.Types.ObjectId(user._id);
    const { acceptMessages }: { acceptMessages: boolean } = await request.json();

    try {
        const updatedUser = await UserModel.findByIdAndUpdate(
            userId,
            { isAcceptingMessages: acceptMessages },
            { new: true }
        );
        if (!updatedUser) {
            return Response.json(
                { success: false, message: "User not found" },
                { status: 404 }
            );
        }
        return Response.json(
            {
                success: true, message: "User updated successfully",
                updatedUser
            },
            { status: 200 }
        );
    } catch (error) {
        console.error(error);

        return Response.json(
            { success: false, message: "Failed to update user" },
            { status: 500 }
        );
    }

}

export async function GET(request: Request) {
    await dbConnect();
    const session = await getServerSession(authOptions);
    const user = session?.user;
    if (!user || !session) {
        return Response.json(
            { success: false, message: "Not Authenticated" },
            { status: 401 });
    }
    const userId = user._id;
    try {
        const foundUser = await UserModel.findById(userId);
        if (!foundUser) {
            return Response.json(
                { success: false, message: "User not found" },
                { status: 404 }
            );
        }
        return Response.json(
            {
                success: true,
                message: "User found",
                isAcceptingMessages: foundUser.isAcceptingMessages

            },
            { status: 200 }
        );
    } catch (error) {
        console.error(error);
        return Response.json(
            { success: false, message: "Failed to retrieve user" },
            { status: 500 }
        );
    }
}

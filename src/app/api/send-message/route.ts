import dbConnect from "@/lib/dbConnect";
import { UserModel } from "@/model/User";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import { Message } from "@/model/User";

export async function POST(request: Request) {
    await dbConnect();
    const { content } = await request.json()
    const session = await getServerSession(authOptions);
    const currentUser = session?.user;
    if (!currentUser || !session) {
        return Response.json(
            { success: false, message: "Not Authenticated" },
            { status: 401 });
    }
    try {
        const user = await UserModel.findOne({ username: currentUser.username });
        if (!user) {
            return Response.json(
                { success: false, message: "User not found" },
                { status: 404 }
            );
        }
        if (!user.isVerified) {
            return Response.json(
                { success: false, message: `${user.username} is not verified. Can't send message to unverified users` },
                { status: 403 }
            );
        }
        if (!user.isAcceptingMessages) {
            return Response.json(
                { success: false, message: "User is not accepting messages" },
                { status: 403 }
            );
        }

        const newMessage = { content, createdAt: new Date() };
        user.messages.push(newMessage as Message);

        await user.save();

        return Response.json(
            { success: true, message: "Message sent successfully" },
            { status: 200 }
        );

    } catch (error) {
        console.error(error);
        return Response.json(
            { success: false, message: "Failed to send message" },
            { status: 500 }
        );
    }
}
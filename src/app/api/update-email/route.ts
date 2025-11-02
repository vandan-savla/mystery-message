// /api/update-email/route.ts
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import { NextResponse } from "next/server";
import { sendVerificationEmail } from "@/helpers/sendVerificationEmail";
import dbConnect from "@/lib/dbConnect";
import { UserModel } from "@/model/User";
import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);



export async function POST(req: Request) {
    await dbConnect();
    const session = await getServerSession(authOptions);
    console.log("Session in update-email:", session);
    if (!session || !session.user) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { email } = await req.json();
    if (!email || !email.includes("@")) {
        return NextResponse.json({ message: "Invalid email" }, { status: 400 });
    }

    // Update email and reset verification
    const userId = session.user._id;
    try {
        const user = await UserModel.findById(userId);
        if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }
        if (user.email === email) {
            return NextResponse.json({ message: "Email is the same as the current one" }, { status: 400 });
        }
        user.email = email;
        user.isVerified = false;
        user.verifyCode = Math.floor(100000 + Math.random() * 900000).toString();
        user.verifyCodeExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now
        await user.save();

        const emailResponse = await sendVerificationEmail(user.email, user.username, user.verifyCode);

        if (!emailResponse.success)
            return NextResponse.json(
                {
                    success: false,
                    message: emailResponse.message
                },
                { status: 500 }
            );
    } catch (error) {
        console.error("Error updating email:", error);
        return NextResponse.json({ message: "Error updating email" }, { status: 500 });
    }

    return NextResponse.json({ message: "Email updated. Verification sent." });
}

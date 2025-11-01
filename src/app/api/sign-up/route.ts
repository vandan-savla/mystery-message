import { UserModel } from "@/model/User";
import { ApiResponse } from "@/types/apiResponse";
import dbConnect from "@/lib/dbConnect";
import { sendVerificationEmail } from "@/helpers/sendVerificationEmail";
import bcrypt from 'bcryptjs';
import { Resend } from 'resend';
import { success } from "zod";
import { addToBloom, mightExist } from "@/lib/bloomFilter";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
    try {
        await dbConnect();

        const { username, email, password } = await request.json();
        const existingUser = await UserModel.findOne({ email });
        // Bloom filter to filter out usernames

        // if (mightExist(username)) {
        //     return Response.json(
        //         { success: false, message: 'Username likely already taken' },
        //         { status: 400 }
        //     );
        // }
        const usernameExists = await UserModel.findOne({ username, isVerified: true });
        if (usernameExists) {
            return Response.json(
                { success: false, message: 'Username already taken' },
                { status: 400 }
            );
        }
        // Generate a verification code 6 digits
        const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();

        if (existingUser) {
            if (existingUser.isVerified) {
                return Response.json(
                    {
                        success: false,
                        message: 'User with this email already exists'
                    },
                    { status: 400 }
                )
            } else {
                existingUser.username = username;
                const hashedPassword = await bcrypt.hash(password, 10);
                existingUser.password = hashedPassword;
                existingUser.verifyCode = verificationCode;
                const verificationCodeExpiry = new Date();
                verificationCodeExpiry.setMinutes(verificationCodeExpiry.getMinutes() + 10);
                existingUser.verifyCodeExpiry = verificationCodeExpiry;
                await existingUser.save();
            }

        } else {
            const hashedPassword = await bcrypt.hash(password, 10);
            const verificationCodeExpiry = new Date();
            verificationCodeExpiry.setMinutes(verificationCodeExpiry.getMinutes() + 10);
            const newUser = new UserModel({
                username,
                email,
                password: hashedPassword,
                verifyCode: verificationCode,
                verifyCodeExpiry: verificationCodeExpiry,
                isVerified: false,
                isAcceptingMessages: true,
                messages: []
            });
            addToBloom(username);
            await newUser.save();
        }

        const emailResponse = await sendVerificationEmail(email, username, verificationCode);

        if (!emailResponse.success)
            return Response.json(
                {
                    success: false,
                    message: emailResponse.message
                },
                { status: 500 }
            );

        return Response.json(
            {
                success: true,
                message: 'User registered successfully. Verification email sent.'
            },
            { status: 201 }
        )
    } catch (error) {
        return Response.json(
            {
                success: false,
                message: 'Error Registering User'
            },
            { status: 500 }

        )
    }
}
import { z } from 'zod';
import dbConnect from '@/lib/dbConnect'
import { UserModel } from '@/model/User';
import { verifySchema } from '@/schemas/verifySchema';

const verificationCodeSchema = verifySchema

export async function POST(request: Request) {
    await dbConnect();
    try {
        const { username, code } = await request.json();
        const result = verificationCodeSchema.safeParse({ code });

        if (!result.success) {
            const tree = z.treeifyError(result.error);
            const codeErrors = tree.properties?.code?.errors || [];
            return Response.json({
                success: false,
                message: codeErrors?.length > 0 ? codeErrors : "Verification code must be of 6 digits only"
            },
                { status: 500 }
            )
        }

        const verifyCode = result.data.code

        // Validating the verification code - otp
        const user = await UserModel.findOne({
            username
        })
        if (!user) {
            return Response.json(
                {
                    success: false,
                    message: "Verification code is invalid or has expired.",
                },
                { status: 400 }
            );
        }
        const isCodeValid = user.verifyCode === code
        const isCodeNotExpired = new Date(user.verifyCodeExpiry) > new Date

        if (user.isVerified) {
            return Response.json(
                {
                    success: false,
                    message: "User already verified"
                },
                { status: 400 })
        }
        // Important to look at
        // console.log(isCodeValid, isCodeNotExpired)
        if (!isCodeValid) {
            return Response.json(
                {
                    success: false,
                    message: "Verification Code is Invalid. Please enter correct code."
                },
                { status: 400 })
        }

        if (!isCodeNotExpired) {
            return Response.json(
                {
                    success: false,
                    message: "Verification Code is Expired. Please sign up again to get new code."
                },
                { status: 400 })
        }

        user.isVerified = true
        await user.save()
        return Response.json(
            {
                success: true,
                message: "Account verified"
            },
            { status: 200 })

    } catch (error) {
        console.error("Error Verfiying code", error)
        return Response.json(
            {
                success: false,
                message: "Error Verfiying code"
            },
            { status: 500 }
        )
    }
}
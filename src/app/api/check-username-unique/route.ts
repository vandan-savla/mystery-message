import { z } from 'zod';
import dbConnect from '@/lib/dbConnect'
import { UserModel } from '@/model/User';
import { usernameValidaton } from '@/schemas/signUpSchema';
import { messageSchema } from '@/schemas/messageSchema';

const UsernameQuerySchema = z.object({
    username: usernameValidaton
})

export async function GET(request: Request) {
    await dbConnect();
    try {
        const { searchParams } = new URL(request.url)
        const queryParam = {
            username: searchParams.get('username')
        }
        const result = UsernameQuerySchema.safeParse(queryParam)
        if (!result.success) {
            const tree = z.treeifyError(result.error);
            const usernameErrors = tree.properties?.username?.errors || [];
            return Response.json(
                {
                    success: false,
                    message: usernameErrors?.length > 0 ? usernameErrors : "Invalide Query parameters"
                },
                { status: 400 })
        }

        const { username } = result.data
        const usernameExists = await UserModel.findOne({
            username, isVerified: "true"
        })

        if (usernameExists) {
            return Response.json(
                {
                    success: false,
                    message: "Username is already taken"
                },
                { status: 400 })
        }
        return Response.json(
            {
                success: true,
                message: "Username is available"
            },
            { status: 200 })
    } catch (error) {
        console.error("Error checking username", error)
        return Response.json(
            {
                success: false,
                message: "Error checking username"
            },
            { status: 500 }
        )
    }
}
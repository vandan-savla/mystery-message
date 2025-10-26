import NextAuth, { DefaultSession } from "next-auth"

declare module 'next-auth' {
    interface Session {
        user: {
            _id?: string;
            isVerified?: boolean;
            isAcceptingMessages?: boolean;
            username?: string;
        } & DefaultSession["user"];

    }
    interface User {
        _id?: string;
        email?: string;
        username?: string;
        isVerified?: boolean;
        isAcceptingMessages?: boolean;
    }
    // session: {
    //     user: {
    //         _id?: string;
    //         isVerified?: boolean;
    //         isAcceptingMessages?: boolean;
    //         username?: string;
    //     } & DefaultSession["user"];

    // }
}


declare module "next-auth/jwt" {
    interface JWT {
        _id?: string;
        isVerified?: boolean;
        isAcceptingMessages?: boolean;
        username?: string;
    }
}
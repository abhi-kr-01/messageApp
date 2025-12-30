import { NextAuthOptions } from "next-auth";
//import Credentials from "next-auth/providers/credentials"; // it provide all crdential not specific like google,facebook,github etc.
// it is for custom auth
import CredentialsProvider from "next-auth/providers/credentials";

import bcrypt from "bcryptjs";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User.model";
import { boolean } from "zod";

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            id: "credentials",
            name: "Credentials",
            credentials : {
                email : { label: "Email", type: "text"},
                password: { label: "Password", type: "password"}
            },
            async authorize(credentials: any): Promise<any> {
                await dbConnect()
                try{
                    const user = await UserModel.findOne({
                        $or: [
                            {email: credentials.identifier},
                            {username: credentials.identifier}
                        ]
                    })
                    if(!user){
                        throw new Error("No user found with this account before login");
                    }

                    if(!user.isVerified){
                        throw new Error("Please verifu your Email");
                    }
                    const isPasswordCorrect = await bcrypt.compare(credentials.password,user.password);

                    if(isPasswordCorrect){
                        return user
                    }else{
                        throw new Error("Incorrect Password")
                    }
                }catch(err:any){
                    throw new Error(err);
                }
            }
        })
    ],
    // we will to modify strategies using callbacks
    callbacks: {
        async session({ session , token}) {
            if(token._id && session.user){
                session.user._id = token._id as string
                session.user.isVerified = token.isVerified as boolean
                session.user.isAcceptingMessages = token.isAcceptingMessages as boolean
                session.user.username = token.username as string
            }
            return session
        },
        async jwt({token, user}) {
            if(user){
                token._id = user._id?.toString(),
                token.isVerified = user.isVerified;
                token.isAcceptingMessages = user.isAcceptingMessages
                token.username = user.username
            }
            return token
        },
    },
    // if we use pags then we dont only define routes we goes directly nextAuth
    // after this routes
    // we haven't to design page nextjs authomatically design signInn page
    pages: {
        //signIn : '/auth/signin'  -- nextAuth hi handle krta hai this route
        // if we design custom page for this
        signIn: '/sign-In'
    },
    session: {
        strategy: "jwt"
    },
    secret: process.env.NEXTAUTH_SECRET,
}
// we can also use adapter when we use ORm (prisma, drizzle  etc..)
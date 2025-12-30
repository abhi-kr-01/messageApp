import { getServerSession, User } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/option";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User.model";
import mongoose from "mongoose";

// we will use "mongoDB aggregation pipeline" for render all message of logged in User

export async function GET(request: Request){
    await dbConnect()

    const session = await getServerSession(authOptions);
    const user: User =  session?.user as User;

    if(!session || !user){
        return Response.json(
            {
                success: false,
                message : " User not logged in"
            },{ status: 401 }
        )
    }

    const userId = new mongoose.Types.ObjectId(user._id);
    try {
        //aggregation pipeline - it return array of object
        const user = await UserModel.aggregate([
            {$match: {id : userId}},
            {$unwind: '$messages'},  // unwind mostly used when data store in array
            {$sort: {'messages.createdAt': -1}},
            {$group: { _id: '$_id', messages: {$push: '$messages'}}}
        ])

        if(!user || user.length === 0){
            return Response.json(
                {
                    success: false,
                    message : " User not found"
                },{ status: 401 }
            )
        }

         return Response.json(
            {
                success: true,
                messages: user[0].messages,
            },{ status: 401 }
        )

    } catch (error) {
        console.error("unexpectex Error",error);
        return Response.json({
                success: false,
                message: "something error occured",
            },{status: 401})
    }

}
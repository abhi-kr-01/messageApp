import { getServerSession, User } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/option";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User.model";

// post req - logged user can toggle for accepting messsage or not
export async function POST(request: Request) {
    await dbConnect();


    const session = await getServerSession(authOptions);
    const user: User =  session?.user as User;

    if(!session || !user){
        return Response.json(
            {
                success: false,
                message : " User not logged in"
            },{status: 401}
        )
    }

    const userId = user._id;
    const { acceptMessage } = await request.json()

    try {
        const updatedUser =  await UserModel.findById(userId, {isAcceptingMessage: acceptMessage}, {new : true}) // 
        // 1st arg : find user with this id
        // 2nd arg : modificaton in user table that parameters
        //3rd arg: new == true -- return the updated schema

        if(!updatedUser){
            return Response.json(
            {
                success: false,
                message : "failed to update user status to isAcceptingMessages"
            },{status: 401}
        )
        }

        return Response.json(
            {
                success: true,
                message : " Message acceptance status updated successfully",
                updatedUser
            },{status: 200}
        )

    } catch (error) {
        console.error("Failed to update user status to accept messages",error)

        return Response.json(
            {
                success: false,
                message: "failed to update user to accept messages"
            },{ status : 500}
        )
    }
}

export async function GET(request: Request) {
    await dbConnect();

    const session = await getServerSession(authOptions);
    const user: User =  session?.user as User;

    if(!session || !user){
        return Response.json(
            {
                success: false,
                message : " User not logged in"
            },{status: 401}
        )
    }

    const userId = user._id;

    try {
        const foundUser = await UserModel.findById(userId);

        if(!foundUser){
            return Response.json(
                {
                    success: false,
                    message: "User not found"
                }, { status: 404}
            )
        }

        return Response.json(
                {
                    success: true,
                    isAcceptingMessages : foundUser.isAcceptingMessage
                }, { status: 201}
        )



    } catch (error) {
        console.error("Error", error);
        return Response.json(
            {
                success: false,
                message: "Error in getting accepting status "
            },{ status : 500}
        )
    }
}
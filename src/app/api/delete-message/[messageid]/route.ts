import { getServerSession, User } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/option";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User.model";

// we will use "mongoDB aggregation pipeline" for render all message of logged in User

export async function GET(request: Request, {params}:{params:{messageid:string}}){
    const messageId = params.messageid;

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

    try {
        const updatedResult = await UserModel.updateOne(
            {_id: user._id},
            {$pull: {messages: {_id: messageId}}}
        )

        if(updatedResult.modifiedCount == 0){
            return Response.json(
                {
                    success: false,
                    message: "Message not found or already deleted"
                },{status: 501}
            )
        }

        return Response.json(
                {
                    success: true,
                    message: "Message deleted"
                },{status: 200}
            )
    } catch (error) {
        console.error("error is delete route",error);
        return Response.json({
            success: false,
            message: "error in deleting message"
        },{status:401})
    }

}
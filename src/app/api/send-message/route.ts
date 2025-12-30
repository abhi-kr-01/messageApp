import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User.model";
import { Message } from "@/model/User.model";
import { success } from "zod";

export async function POST(request: Request){
    await dbConnect();

    const { username, content} = await request.json()

    try {
        const user = await UserModel.findOne({username});

        if(!user){
            return Response.json({
                success: false,
                message: "User not found",
            },{status: 404})
        }

        // is user acceptin the messages

        if(!user.isAcceptingMessage){
            return Response.json({
                success: false,
                message: "User isn't accepting messages",
            },{status: 403})
        }

        const newMessage = { content, createdAt: new Date()}

        user.messages.push(newMessage as Message);

        await user.save();

        return Response.json({
                success: true,
                message: "message sent successfully",
            },{status: 200})
    } catch (error) {
        console.error("Error adding messages",error);
        return Response.json({
                success: false,
                message: "Internal server error",
            },{status: 500})
    }
}

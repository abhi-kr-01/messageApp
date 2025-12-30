import mongoose ,{ Schema, Document } from "mongoose";

export interface Message extends Document {
    content : string,
    createdAt : Date
}

const MessageSchema: Schema<Message> = new Schema({
    content: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        required: true,
        default: Date.now
    }
})

export interface User extends Document {
    username: string,
    email: string,
    password : string,
    createdAt: Date,
    verifyCode: string,
    verifyCodeExpiry: Date,
    isVerified: boolean,
    isAcceptingMessage: boolean,
    messages: Message[],
}

const UserSchema : Schema<User> = new Schema({
    username: {
        type: String,
        required: [true, "Username is required"],
        trim : true,
        unique: true
    },
    email: {
        type: String,
        required: [true,"email is required"],
        unique: true,
        match: [/.+\@.+\..+/, "please use a valid email address"]    // regex for validate email address 
        // already present in mongoose
    },
    password: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date
    },
    verifyCode: {
        type: String,
        required: [true,"Verify code is required"],
    },
    verifyCodeExpiry: {
        type: Date,
        required: [true, "Verify code expiry is required"],
    },
    isVerified:{
        type: Boolean,
        default: false,
    },
    isAcceptingMessage:{
        type: Boolean,
        default: true,
    },
    messages: [MessageSchema]
})

// exporting data in nextjs is different from normal exporting

const UserModel = (mongoose.models.User as mongoose.Model<User>) || (mongoose.model<User>("User", UserSchema))

export default UserModel;

//mongoose.models.User  - is totally in nextjs for export data from
//  alreay build model - but as mongoose.
//  ---Model<User>--- this is ts  of specifying data in User type
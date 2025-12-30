
import 'next-auth';
import { DefaultSession } from 'next-auth';

// in this we change the model of already exist "User type " in next-auth
// with adding some thing as required ?

declare module 'next-auth' {
    interface User {
        _id ? : string;
        isVerified?: boolean;
        isAcceptingMessages?:boolean;
        username?: string;
    }
    interface Session{
        user : {
            _id: string;
            isVerified: boolean;
            isAcceptingMessages:boolean;
            username: string;
        } & DefaultSession['user']

    }
}

// declare module 'next-auth/jwt'  -- this is alternative way to modify 
//module

// declare module 'next-auth/jwt' {
//     jwt : {
//         _id ? : string,
//         isVerified?: boolean,
//         isAcceptingMessages?:boolean,
//         username?: string,
//     }
// }
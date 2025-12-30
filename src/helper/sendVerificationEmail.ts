import {resend} from '@/lib/resend';
import VerificationEmail from '../../emails/verificationEmail';
import { ApiResponse } from '@/types/ApiResponse';
import { string } from 'zod';

export async function sendVerificationEmail(
    email: string,
    username: string,
    verifyCode: string
): Promise<ApiResponse>{
    try{
        await resend.emails.send(({
            from: 'onboarding@resnd.dev',
            to: email,
            subject:'Verification code',
            react: VerificationEmail({username,otp: verifyCode}),
        }))
        return {success: true, message: 'verification email seend successfully'}
    }catch(err){
        console.log("Error sending verification email",err);
        return {success: false, message: 'Failed to send verification EMail'};
    }
} 
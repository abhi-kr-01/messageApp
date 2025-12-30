"use client"
import { Button } from "@/components/ui/button";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { verifySchemaValidation } from "@/schemaValidation/verifySchema";
import { ApiResponse } from "@/types/ApiResponse";
import { zodResolver } from "@hookform/resolvers/zod";
import axios, { AxiosError } from "axios";
import { Form } from "@/components/ui/form";
import { useParams, useRouter } from "next/navigation"
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from 'zod';

const page = () => {
    const router = useRouter();

    // take data from params
    const params = useParams<{username: string}>()  // by using inBuild Hook

    const form = useForm({
        resolver: zodResolver(verifySchemaValidation)
    })

    const onSubmit = async (data: z.infer<typeof verifySchemaValidation>) => {
        try {
            const response = await axios.post(`/api/verify-code`,{
                username: params.username,
                code: data.code
            })

            toast("Success",{
                description: response.data.message
            })

            router.replace(`sign-in`)
        } catch (error) {
            console.log("Error in signup of user", error)
            const axiosError = error as AxiosError<ApiResponse>
            toast("signup failed",{
                description: axiosError.response?.data.message
            })
        }
    }

    return (
        <div className="flex justify-center items-center min-h-screen
        bg-gray-100">
            <div className="w-full max-w-md p-8 space-y-8
                bg-white rounded-lg shadow-md">
                    <div className="text-center">
                        <h1 className='text-4xl font-extrabold
                        tracking-tight lg:text-5xl mb-6'>
                        Verify Your Account</h1>
                        <p className='mb-4'>Enter the verification code
                            sent to your email
                        </p>
                    </div>
                    <div>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)}
                            className="space-y-8">
                                <FormField
                                    control={form.control}
                                    name="code"
                                    render={({field})=> (
                                        <FormItem>
                                            <FormLabel>Verification code</FormLabel>
                                            <FormControl>
                                                <Input placeholder="code" {...field}/>
                                            </FormControl>
                                            <FormMessage/>
                                        </FormItem>
                                    )}/>
                                    <Button type="submit">Submit</Button>
                            </form>
                        </Form>
                    </div>
            </div>
        </div>
    )
}
export default page
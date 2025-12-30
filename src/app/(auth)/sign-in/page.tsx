'use client'
import axios, {AxiosError} from 'axios';
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z  from "zod"
import Link from "next/link"
import { useEffect, useState } from "react"
import {  useDebounceCallback } from "usehooks-ts"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { ApiResponse } from '@/types/ApiResponse';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';
import { signInSchemaValidation } from '@/schemaValidation/signInSchema';
import { signIn } from 'next-auth/react';

function page(){
    // router
    const router = useRouter();  // navigation router


    // zod implementation

    const form = useForm({
        resolver: zodResolver(signInSchemaValidation),
        defaultValues: {
            identifier: '',
            password: ''
        }
    });


    const onSubmit = async (data: z.infer<typeof signInSchemaValidation>) => {
        const response = await signIn('credentials',{   // nextAuth inBuild signIn method to 
            redirect: false,
            identifier: data.identifier,
            password: data.password
        })

        if(response?.error){
            toast("Login Failed",{
                description: "Incorrect username or passsword"
            })
        }

        if(response?.url){
            router.replace('/dashboard')
        }
    }

    return(
        <>
            <div className='flex justify-center items-center min-h-screen
            bg-gray-100'>
                <div className='w-full max-w-md p-8 space-y-8
                bg-white rounded-lg shadow-md'>
                    <div className='text-center'>
                        <h1 className='text-4xl font-extrabold
                        tracking-tight lg:text-5xl mb-6'>
                        Join Mystery message</h1>
                        <p className='mb-4'> Sign In to start
                        your anonymous adventure</p>
                    </div>
                    <div>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)}
                            className='space-y-6'>
                                <FormField
                                    control={form.control}
                                    name="identifier"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>email</FormLabel>
                                        <FormControl>
                                            <Input placeholder="email/username" {...field} 
                                            />
                                        </FormControl>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                    />
                                <FormField
                                    control={form.control}
                                    name="password"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>password</FormLabel>
                                        <FormControl>
                                            <Input type='password' placeholder="password" {...field} 
                                            />
                                        </FormControl>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                    />
                                    <Button type='submit'>
                                        SignIn
                                    </Button>
                            </form>
                        </Form>
                        <div className='text-center mt-4'>
                            <p>
                                New member?{' '}
                                <Link href={'/sign-up'} className='text-blue-600
                                hover:text-blue-800'> Signup</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default page;
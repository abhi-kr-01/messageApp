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
import { signUpSchemaValidation } from "@/schemaValidation/signUpSchema"
import { ApiResponse } from '@/types/ApiResponse';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';

function page(){

    //functionallity
    const [username,setUsername] = useState('');
    const [usernameMessage,setUsernameMessage]= useState('');
    const [isChechkingUsername,setisChechkingUsername] = useState(false);
    const [isSubmitting,setIsSubmitting]=useState(false);

    // debounce
    const debounced = useDebounceCallback(setUsername,300); // ms-millisecond

    // router
    const router = useRouter();  // navigation router


    // zod implementation

    const form = useForm({
        resolver: zodResolver(signUpSchemaValidation),
        defaultValues: {
            username: '',
            email: '',
            password: ''
        }
    });

    useEffect(()=>{
        //check username
        const checkUsernameUniqueness = async () => {
            if(username){
                setisChechkingUsername(true); // checking continue
                setUsernameMessage('');

                try {
                    // use axios to get data from backend
                    const response = await axios.get(`/api/check-username-unique?username=${username}`)
                    console.log(response);

                    setUsernameMessage(response.data.message)
                } catch (error) {
                    const axiosError = error as AxiosError<ApiResponse>;
                    setUsernameMessage(
                        axiosError.response?.data.message ?? "Error checking username"
                    )
                }
                finally {
                    setisChechkingUsername(false)
                }
            }
        }

        checkUsernameUniqueness()

    },[username])

    const onSubmit = async (data: z.infer<typeof signUpSchemaValidation>) => {
        setIsSubmitting(true);
        try {
            const response = await axios.post<ApiResponse>('/api/signup',data)
            //toasting user 
            toast("submitted",{
                description: response.data.message
            })

            router.replace(`/verify/${username}`)  // redirect to verification of code
            setIsSubmitting(false);

        } catch (error) {
            console.error("Error in signup of user",error);
            const axiosError = error as AxiosError<ApiResponse>;
            let errormessage = axiosError.response?.data.message

            toast("signedup Failed",{
                description: errormessage,
                
            })
            setIsSubmitting(false);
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
                        <p className='mb-4'> Sign up to start
                        your anonymous adventure</p>
                    </div>
                    <div>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)}
                            className='space-y-6'>
                                <FormField
                                    control={form.control}
                                    name="username"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>Username</FormLabel>
                                        <FormControl>
                                            <Input placeholder="username" {...field} 
                                            onChange={(e)=> {
                                                field.onChange(e)
                                                debounced(e.target.value)
                                            }}
                                            />
                                        </FormControl>
                                        {isChechkingUsername && <Loader2 className='animate-spin'/>}
                                        {/* <p className={`text-sm ${usernameMessage === "Username is unique" ? 'text-green-500':'text-red-500'} `}> test {usernameMessage}</p> */}
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                    />
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>email</FormLabel>
                                        <FormControl>
                                            <Input placeholder="email" {...field} 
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
                                    <Button type='submit' disabled={isSubmitting}>
                                        {
                                            isSubmitting ? (
                                                <>
                                                <Loader2 className='mr-2 h-4 w-4 animate-spin'> please wait</Loader2>
                                                </>
                                            ): ('signup')
                                        }
                                    </Button>
                            </form>
                        </Form>
                        <div className='text-center mt-4'>
                            <p>
                                Already member?{' '}
                                <Link href={'/sign-in'} className='text-blue-600
                                hover:text-blue-800'> Sign in</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default page;
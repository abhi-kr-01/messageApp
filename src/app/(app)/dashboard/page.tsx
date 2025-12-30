"use client"
import MessageCard from "@/components/MessageCard";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Message } from "@/model/User.model"
import { acceptMessageSchemaValidation } from "@/schemaValidation/acceptMessageSchema";
import { ApiResponse } from "@/types/ApiResponse";
import { zodResolver } from "@hookform/resolvers/zod";
import { Switch } from "@radix-ui/react-switch";
import axios, { AxiosError } from "axios";
import { Loader2, RefreshCcw } from "lucide-react";
import { User } from "next-auth";
import { useSession } from "next-auth/react";
import { useCallback, useEffect, useState } from "react"
import {  useForm } from "react-hook-form";
import { toast } from "sonner";


export default function page(){

    const [messages,setMessages] = useState<Message[]>([])
    const [isLoading,setIsLoading] = useState(false);
    const [isSwitching, setIsSwitching] = useState(false)

    //optimistic UI -- in UI you'll see the event but in backend it happen after 
    //some time

    const handleDeleteMessage = (messageId: string) => {
        setMessages(messages.filter((message) => message._id.toString() !== messageId))
    }

    const {data: session} = useSession();

    const form = useForm({
        resolver: zodResolver(acceptMessageSchemaValidation)
    })
    const {register, watch, setValue} = form;
    const acceptMessage = watch('acceptMessage')

    const fetchAcceptMessage = useCallback(async ()=>{
        setIsSwitching(true)
        try {
            const response = await axios.get('/api/accept-message')
            setValue('acceptMessage',response.data.isAcceptingMessage)
        } catch (error) {
            const axiosError = error as AxiosError<ApiResponse>;
            toast("Error",{
                description: axiosError.response?.data.message ||
                "Failed to fetch message settings"
            })
        }
        setIsSwitching(false);
    },[setValue])

    const fetchMessages = useCallback(async(refresh : boolean = false)=> {
        setIsLoading(true);
        setIsSwitching(false);
        try {
            const response = axios.get('/api/get-message')
            setMessages((await response).data.message || [])
            if(refresh){
                toast("Refreshed messages",{
                    description: "Showing Latest messages"
                })
            }
        } catch (error) {
            const axiosError = error as AxiosError<ApiResponse>;
            toast("Error",{
                description: axiosError.response?.data.message ||
                "Failed to fetch message settings"
            })
        }
        setIsLoading(false);
        setIsSwitching(false);
    },[setIsLoading,setMessages])


    useEffect(()=> {
        
    if(!session || !session.user){
        return 
    }

    fetchMessages()
    fetchAcceptMessage()

    },
    [session,
    setValue,
    fetchAcceptMessage,
    fetchMessages]
    )

    // handle switch change

    const handleSwitch = async () => {
        try {
            const response = await axios.post('/api/accept-message',{
                acceptMessage: !acceptMessage
            })
            setValue('acceptMessage',!acceptMessage)
            toast(`${response.data.message}`)
        } catch (error) {
            const axiosError = error as AxiosError<ApiResponse>;
            toast("Error",{
                description: axiosError.response?.data.message ||
                "Failed to fetch message settings"
            })
        }

    }

    const {username} = session?.user as User
    //TODO : do more research to find baseURl
    // in react :- REACT_APP_API_BASE_URL
    // in Next :- NEXT_PUBLIC_
    const baseURL = `${window.location.protocol}//${window.location.host}`
    const profileURL = `${baseURL}/u/${username}`

    const copyToClipboard = () => {
        navigator.clipboard.writeText(profileURL);
        toast("Copied");
    }


    if(!session || !session.user){
        return <div>Plesae Login</div>
    }

    return (
    <div className="my-8 mx-4 md:mx-8 lg:mx-auto p-6 bg-white rounded w-full max-w-6xl">
      <h1 className="text-4xl font-bold mb-4">User Dashboard</h1>

      <div className="mb-4">
        <h2 className="text-lg font-semibold mb-2">Copy Your Unique Link</h2>{' '}
        <div className="flex items-center">
          <input
            type="text"
            value={profileURL}
            disabled
            className="input input-bordered w-full p-2 mr-2"
          />
          <Button onClick={copyToClipboard}>Copy</Button>
        </div>
      </div>

      <div className="mb-4">
        <Switch
          {...register('acceptMessage')}
          checked={acceptMessage}
          onCheckedChange={handleSwitch}
          disabled={isSwitching}
        />
        <span className="ml-2">
          Accept Messages: {acceptMessage ? 'On' : 'Off'}
        </span>
      </div>
      <Separator />

      <Button
        className="mt-4"
        variant="outline"
        onClick={(e) => {
          e.preventDefault();
          fetchMessages(true);
        }}
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <RefreshCcw className="h-4 w-4" />
        )}
      </Button>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
        {messages.length > 0 ? (
          messages.map((message, index) => (
            <MessageCard
              key={message._id.toString()}
              message={message}
              onMessageDelete={handleDeleteMessage}
            />
          ))
        ) : (
          <p>No messages to display.</p>
        )}
      </div>
    </div>
  );
}

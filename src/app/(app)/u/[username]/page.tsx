'use client'
import React, { useState } from 'react';
import axios, { AxiosError } from 'axios';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { CardHeader, CardContent, Card } from '@/components/ui/card';
//import { useCompletion } from 'ai/react';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
//import { toast } from 'sonner';
import * as z from 'zod';
import { ApiResponse } from '@/types/ApiResponse';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { messageSchemaValidation } from '@/schemaValidation/messageSchema';
import { toast } from 'sonner';

export default function page(){

    const params = useParams();
    const username = params.username;

    const form = useForm({
        resolver: zodResolver(messageSchemaValidation)
    });

    const messageContent = form.watch('content');

    const handleMessage =(message: string)=>{
        form.setValue('content',message);
    }

    const onSubmit = async(data:z.infer<typeof messageSchemaValidation>)=>{
        try {
            const response = await axios.post('/api/send-message',
                {
                    ...data,
                    username
                }
            );

            toast(`${response.data.message}`)
            form.reset({...form.getValues(),content: ''})
        } catch (error) {
            const axiosError = error as AxiosError<ApiResponse>;
      toast("Error",{
        description:
          axiosError.response?.data.message ?? 'Failed to sent message',
      });
        }
    }

    return (
        <div>
            <h1 className="text-4xl font-bold mb-6 text-center">
        Public Profile Link
      </h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Send Anonymous Message to @{username}</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Write your anonymous message here"
                    className="resize-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
            <div className="flex justify-center">
            <Button onClick={() => handleMessage(messageContent)}>Send It</Button>
          </div>
        </form>
      </Form>
        </div>
    )
}
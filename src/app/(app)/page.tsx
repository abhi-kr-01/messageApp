'use client'

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import messages from "@/messages.json";

import { Skeleton } from "@/components/ui/skeleton"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { useEffect, useState } from "react"
export default function Home() {

  const [data,setData] = useState(0)
  
  useEffect(()=> {
    const timerId = setTimeout(()=>{
      setData(messages.length);
      
    },2000)
  },[])


  return (
    <>
    <main className="grow flex flex-col items-center
    justify-center px-4 md:px-24 py-12">
      <section className="text-center mb-8 md:mb-12">
        <h1 className="text-3xl md:text-5xl font-bold">
          Dive  into the world of Anonymous Conservatons
        </h1>
        <p className="mt-3 md:mt-4 text-base md:text-lg">Explore Mystery Message
         - When your identity remains a secret.
        </p>
      </section>
      <Carousel 
      // we can add plugin for giving effect on carousel
      className="w-full max-w-xs">
      <CarouselContent>
        {
          messages.map((message, index)=> (
            <CarouselItem key={index}>
            <div className="p-1">
              <Card>
                <CardHeader>
                  {message.title}
                </CardHeader>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-lg font-semibold">{message.content}</span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
          ))
        }
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
    </main>
    <div className="text-center bg-gray-600 text-3xl">
        {
          data ? (
            <p>{data}</p>
          ):(
            <div className="ml-150 flex items-center space-x-4">
      <Skeleton className=" h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
          )
        }
    </div>
    <footer className="text-center p-4 md:p-6">
        Mystery message.All rights reserved.
    </footer>
    </>
  );
}

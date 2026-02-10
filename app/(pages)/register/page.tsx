'use client'
import React, { useState } from 'react'

import { Input } from "@/components/ui/input"
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { useForm } from 'react-hook-form'
import { Loader, Loader2 } from 'lucide-react'
import { zodResolver } from '@hookform/resolvers/zod'
import * as zod from "zod"
import { useRouter } from 'next/navigation'




const schema = zod.object({
  name:zod.string().nonempty('Name is required').min(3,'name must be at least 3 characters'),
  email:zod.string().nonempty('Email is required').regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,'Invalid email'
),
password:zod.string().nonempty('password is required').regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/,'Matches 8 or more characters that are alphanumeric or from the specified special character set  at least one uppercase letter. at least one lowercase letter. at least one digit.<br/> at least one special character.'),
rePassword:zod.string().nonempty('rePassword is required'),
phone:zod
  .string()
  .nonempty('Phone is required')
  .regex(/^01[0-2,5]{1}[0-9]{8}$/, 'Invalid Egyptian phone number')
}).refine((data)=> data.rePassword === data.password ,{path: ['rePassword'],message:'password and rePassword dont match'})

type RegisterFormData = zod.infer<typeof schema>
export default function Register() {
  const [isLoading, setIsLoading] = useState(false)
  const [apiError, setApiError] = useState(null)
  const router = useRouter()
  
  const form = useForm({
    defaultValues:{
      name:'',
      email:'',
      password:'',
      rePassword:'',
      phone:''
    },
    resolver:zodResolver(schema),
    mode:"onBlur"
  })
  // console.log(form);
  

  async function sendData(userData:RegisterFormData){
    setIsLoading(true)
  const response = await  fetch('https://ecommerce.routemisr.com/api/v1/auth/signup',{
      method:'POST',
      body:JSON.stringify(userData),
      headers:{
        'content-type':'application/json'
      }
    })
    const data = await response.json()
    console.log(data);
    setIsLoading(false)
   if(data.message == 'success'){
    router.push('/login')
   }
   else{
    setApiError(data.message)
   }

  }
  return <>
  <div className='flex flex-col justify-center items-center min-h-[75vh] mt-5'>
    <h1 className='my-4 text-2xl'>Register now and join US</h1>
    <Card className='p-5 w-sm'>
      
      <Form {...form}>
       {/* onSubmit={form.handleSubmit(onsubmit)} */}
      <form onSubmit={form.handleSubmit(sendData)}  className="space-y-8">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="Ali" {...field}  />
              </FormControl>
              
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="ali@example.com" {...field}  />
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
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input placeholder="Ali@123" {...field} />
              </FormControl>
              
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="rePassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>rePassword</FormLabel>
              <FormControl>
                <Input placeholder="Ali@123" {...field} />
              </FormControl>
              
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone</FormLabel>
              <FormControl>
                <Input placeholder="01009009000" {...field} />
              </FormControl>
              
              <FormMessage />
            </FormItem>
          )}
        />
        <Button className='w-full cursor-pointer ' type="submit">{isLoading && <Loader2 className='animate-spin'/>}Submit</Button>
        {apiError && <span className='text-center text-red-500'>{apiError}</span>}
      </form>
    </Form>
    </Card>

  </div>
  
  </>
}

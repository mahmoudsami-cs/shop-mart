'use client'
import React, { useState } from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import {signIn} from "next-auth/react"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card } from '@/components/ui/card'
import { useSearchParams } from 'next/navigation'
import { Loader, Loader2 } from 'lucide-react'
import Link from 'next/link'
const formSchema = z.object({
  email:z.email('invalid email').nonempty('email is required'),
  password:z.string().nonempty('password is required').min(6,'min length is 6 characters')
})
type formField = z.infer<typeof formSchema>;
export default function Login() {
  const [isLoading, setIsLoading] = useState(false)
  let searchParams = useSearchParams()
  console.log(searchParams.get('error'));
  
  // 1. Define your form.
  const form = useForm<formField>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: ''
    },
  })
 
  // 2. Define a submit handler.
  async function onSubmit(values:formField) {
    setIsLoading(true)
    const response = await signIn("credentials",{
      email:values.email,
      password:values.password,
      callbackUrl:"/",
      redirect:true
    })
    setIsLoading(false)
    console.log(values)
  }
  return <>
  <div className='flex flex-col justify-center items-center min-h-[75vh]'>
    <h1 className='my-4 text-2xl'>Login Now</h1>
    <Card className='p-5 w-sm'>
      <Form {...form}>
        {searchParams.get('error') && <h2 className='text-red-500 text-center'>{searchParams.get('error')}</h2>}
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>email</FormLabel>
              <FormControl>
                <Input placeholder="ali@example.com" {...field} />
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
                <Input placeholder="Ali@123" {...field} />
              </FormControl>
              
              <FormMessage />
            </FormItem>
          )}
        />
        <Button className='w-full cursor-pointer' type="submit">{isLoading && <Loader className='animate-spin'/>}Submit</Button>
      </form>
    </Form>
    <div className=''>
      <Link href={'/forgotPasswords'} className='text-blue-500 '>Forgot Password?</Link>
    </div>
    </Card>
    <p className='py-3'>if you don’t have an account, please <Link className='text-blue-500 underline' href={'/register'}>SignUp </Link> Now</p>

  </div>
  
  </>
}

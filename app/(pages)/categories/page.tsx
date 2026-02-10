import React from 'react'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from 'next/image'

import Link from 'next/link';
import { CategoryI } from '@/app/interfaces';


export default async function Categories() {
  const response = await fetch("https://ecommerce.routemisr.com/api/v1/categories")
  const {data:categories}:{data:CategoryI[]} = await response.json()
  console.log(categories)
  return (
    <>
    <h1 className='py-3 font-bold'>Categories</h1>
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2'>
          {categories.map((categories)=><div key={categories._id}>
            <Link href={'categories/'+ categories._id}>
            
            < Card>
              
              <CardHeader>
                <Image className='w-full' src={categories.image} width={300} height={300} alt=''/>
                
              </CardHeader>
              
              <CardFooter className=' flex justify-center'>
                <p>{categories.name}</p>
              </CardFooter>
              
            </Card>
            </Link>
          </div>)}
    
          </div>
    
    </>
  )
}

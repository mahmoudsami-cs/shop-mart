import { Params } from 'next/dist/server/request/params'
import React from 'react'
import { productI } from './../../../interfaces/product';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { HeartIcon, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import MyStarIcon from '@/components/myStarIcon/MyStarIcon';
import AddToCart from '@/components/addToCart/AddToCart';

export default async function brandDetails({params} :{params:Params}) {
    let {brandId} = await params;
    console.log(brandId);
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/products?brand='+brandId)
        const {data:products}:{data:productI[]} = await response.json()
        console.log(products);
    
  return <>
  <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 pt-5'>
        {products.map((product)=><div key={product._id}>
        
         <Card >
          <Link href={'/products/'+product._id}>
        <Image src={product.imageCover} className='w-full' alt='' height={300} width={300}/>
        <CardHeader>
          <CardDescription>{product.brand.name}</CardDescription>
          <CardTitle>{product.title.split(' ',2).join( )}</CardTitle>
          <CardDescription>{product.category.name}</CardDescription>
          
          
        </CardHeader>
        <CardContent>
       
          <div className='flex'>
            <MyStarIcon/>
            <MyStarIcon/>
            <MyStarIcon/>
            <MyStarIcon/>

            <p>{product.ratingsAverage}</p>
          </div>
          <p>price : <span className='font-bold'>{product.price}</span> EGP</p>
        </CardContent>
        </Link>
        <AddToCart productId = {product._id}/>
        
      </Card>
       
      </div> )}
      </div>
  </>
}

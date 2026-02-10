import { Params } from 'next/dist/server/request/params'
import { productI } from '@/app/interfaces';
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
import Image from 'next/image';
import ProductSlider from '@/components/productSlider/ProductSlider';
import MyStarIcon from '@/components/myStarIcon/MyStarIcon';
import { Button } from '@/components/ui/button';
import { HeartIcon, ShoppingCart } from 'lucide-react';
import AddToCart from '@/components/addToCart/AddToCart';

export default async function  ProductDetails({params} :{params:Params}) {
     let {productId} =await params;
    console.log(productId)
   
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/products/'+productId)
    const {data:product}:{data:productI} = await response.json()
    console.log(product);
  return <>
  <div className='mt-5' >
    <Card className='grid md:grid-cols-2 items-center w-3/4 mx-auto '>
    <div className='p-2'>
        <ProductSlider images = {product.images} altContent = {product.title} />
        
    </div>
    <div>
     <CardHeader>
    <CardDescription>{product.brand.name}</CardDescription>
    <CardTitle>{product.title}</CardTitle>
    <CardDescription className='py-2 '>{product.description}</CardDescription>
    
  </CardHeader>
  <CardContent className='mt-3'>
    <CardDescription>{product.category.name}</CardDescription>
    <div className='flex gap-1'>
    <MyStarIcon/>
    <MyStarIcon/>
    <MyStarIcon/>
    <MyStarIcon/>
    <p>({product.ratingsQuantity})</p>
    </div>
    <p className='font-bold py-3'>EGP {product.price}</p>
  </CardContent>
  <AddToCart productId = {product._id} />
 {/* productId = {product._id} */}
    </div>
    </Card>

  </div>
  
  </>
}

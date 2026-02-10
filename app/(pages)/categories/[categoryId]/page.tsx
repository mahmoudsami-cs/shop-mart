import React from 'react'
import { CategoryI, productI } from '@/app/interfaces';
import { Params } from 'next/dist/server/request/params';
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
import { SubcategoryI } from './../../../interfaces/subCategory';
import AddToWishList from '@/components/addToWishlist/AddToWishList';


export default async function categoryDetails({params} :{params:Params}) {
    let {categoryId} = await params;
    console.log(categoryId);
    const response =await fetch("https://ecommerce.routemisr.com/api/v1/products?category[in]="+categoryId)
      const {data:products}:{data:productI[]} = await response.json()

      const secondResponse=await fetch(`https://ecommerce.routemisr.com/api/v1/categories/${categoryId}/subcategories`)
  const {data:categorySubcategories}:{data:SubcategoryI[]}=await secondResponse.json()
      console.log(categorySubcategories)
  return <>
  
  <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 pt-5'>
          {products?.map((product)=><div key={product._id}>
          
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
           <CardFooter className='gap-2'>
                    <AddToCart productId = {product._id}/>
                  <AddToWishList productId = {product._id}/>
                  </CardFooter>
          
        </Card>
         
        </div> )}
        </div></>
}

'use client'
import React, { useContext, useEffect, useState } from 'react'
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
import Link from 'next/link';
import { wishlistContext } from '@/components/context/WishlistContext';
import MyStarIcon from '@/components/myStarIcon/MyStarIcon';
import AddToCart from '@/components/addToCart/AddToCart';
import AddToWishList from '@/components/addToWishlist/AddToWishList';
import { productI, WishListResponse } from '@/app/interfaces';
import RemoveWishlistItem from '@/components/removeWishlistItem/removeWishlistItem';
import { WislistRemvedItem } from '@/app/interfaces/removedWishlist';
import toast from 'react-hot-toast';
import { HeartOffIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Wishlist() {
    // let {wishlistData,isLoading,setWishlistData}= useContext(wishlistContext)
    // getWishlist()
     const [wishlistData, setWishlistData] = useState<WishListResponse>()
     const [isLoading, setIsLoading] = useState(false)
     const [wishlistRemovedData, setWishlistRemovedData] = useState<WislistRemvedItem>()
         async function removeWishlistItem(productId:string){
       const response = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist/'+productId,{
         method:'DELETE',
         body:JSON.stringify({productId}),
         headers:{
           token:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5M2RkMWZhMjAzN2YwZDI5MDQzNTc2NSIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY3MTIzMDAzLCJleHAiOjE3NzQ4OTkwMDN9.fMLQ8Dxe95aiVHQNO8EwNENsn9lLy7bnVWQ6xUBwIMk'
         }
       })
       const data:WislistRemvedItem = await response.json()
       console.log(data);
      
       if(data.status == 'success'){
         toast.success('product deleted successfully')
      //  setWishlistData(data)
      getWishlist()
     }
       
     
     }
    async  function getWishlist(){
        setIsLoading(true)
            const response = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist',{
                headers:{
                    token:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5M2RkMWZhMjAzN2YwZDI5MDQzNTc2NSIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY3MTIzMDAzLCJleHAiOjE3NzQ4OTkwMDN9.fMLQ8Dxe95aiVHQNO8EwNENsn9lLy7bnVWQ6xUBwIMk",
                    "content-type":"application/json"
                }
            })
            const data:WishListResponse = await response.json()
    
          
    
            setWishlistData(data)
            console.log(data)
        }
        useEffect(() => {
  getWishlist()
}, [])


  return <>
  
   { wishlistData?.count! > 0?  
  <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 pt-5'>

          {wishlistData?.data.map((product)=><div key={product._id}>
          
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
          {/* <RemoveWishlistItem productId = {product._id}/> */}
          <button className=' cursor-pointer' onClick={()=>removeWishlistItem(product._id)} >
              <HeartOffIcon/>
              
            </button>
          </CardFooter>
          
        </Card>
         
        </div> )}
        </div>
        :
        <div className='min-h-[75vh] flex flex-col justify-center items-center'>
    <h2 className='text-2xl my-4'>No products on your wishlist...</h2>
    <Link href={'/products'}>
    <Button>Add products </Button></Link>
  </div>}
  
  
  </>
}

'use client'
import { HeartIcon, Loader, ShoppingCart } from 'lucide-react';
import React, { useState } from 'react'
import { Button } from '../ui/button';
import toast from 'react-hot-toast';
import { CardFooter } from '../ui/card';

export default  function AddToWishList({productId}:{productId:string}) {
    const [isLoading, setIsLoading] = useState(false)
   async function addProductToWishlist(){
    // setIsLoading(true)
        const response = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist',{
        method:'POST',
        body:JSON.stringify({productId}),
        headers:{
            token:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5M2RkMWZhMjAzN2YwZDI5MDQzNTc2NSIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY3MTIzMDAzLCJleHAiOjE3NzQ4OTkwMDN9.fMLQ8Dxe95aiVHQNO8EwNENsn9lLy7bnVWQ6xUBwIMk",
            'content-type':'application/json'

        }
    })
    
    const data = await response.json()
    data.status == 'success' && toast.success('Product added to your wishlist successfully')
    // setIsLoading(false)
    console.log(data);
    }
    
  return <>
  <button className=' cursor-pointer' onClick={addProductToWishlist}>
    <HeartIcon/>
    
  </button>
  </>
}

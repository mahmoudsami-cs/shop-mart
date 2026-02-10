'use client'
import { productI, WishListResponse } from "@/app/interfaces";
import { createContext, ReactNode, useEffect, useState } from "react";



export const wishlistContext = createContext<{
    wishlistData:WishListResponse|null,
    setWishlistData: (value : WishListResponse|null)=> void,
    isLoading: boolean,
    setIsLoading:(value:boolean)=> void,
    getWishlist:()=> void
}>({
    wishlistData: null,
    setWishlistData : ()=>{},
    isLoading: false,
    setIsLoading:()=>{},
    getWishlist: ()=>{}
})

export default function WishlistContextProvider({children}:{children:ReactNode}){
    const [wishlistData, setWishlistData] = useState<WishListResponse|null>(null)
        const [isLoading, setIsLoading] = useState(false)

  async  function getWishlist(){
    setIsLoading(true)
        const response = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist',{
            headers:{
                token:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5M2RkMWZhMjAzN2YwZDI5MDQzNTc2NSIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY3MTIzMDAzLCJleHAiOjE3NzQ4OTkwMDN9.fMLQ8Dxe95aiVHQNO8EwNENsn9lLy7bnVWQ6xUBwIMk"
            }
        })
        const data:WishListResponse = await response.json()

      

        setWishlistData(data)
        console.log(data.data);
        setIsLoading(false)
        
    }
    useEffect(()=>{
        getWishlist()
    },[])

    return <wishlistContext.Provider value={{wishlistData,setWishlistData,isLoading,setIsLoading,getWishlist}}>
            {children}
        </wishlistContext.Provider>

}
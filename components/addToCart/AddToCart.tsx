"use client";
import React, { useContext, useState } from "react";
import { CardFooter } from "../ui/card";
import { Button } from "../ui/button";
import { HeartIcon, Loader, ShoppingCart } from "lucide-react";
import toast from "react-hot-toast";
import { CartContext } from "../context/cartContext";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function AddToCart({ productId }: { productId: string }) {
  const [isLoading, setIsLoading] = useState(false);
  let { getCart, setCartData } = useContext(CartContext);
  const session = useSession();
  const router = useRouter();
  async function addProductToCart() {
    if (session.status == "authenticated") {
      setIsLoading(true);
      const response = await fetch(
        "https://ecommerce.routemisr.com/api/v1/cart",
        {
          method: "POST",
          body: JSON.stringify({ productId }),
          headers: {
            token:
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5M2RkMWZhMjAzN2YwZDI5MDQzNTc2NSIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY3MTIzMDAzLCJleHAiOjE3NzQ4OTkwMDN9.fMLQ8Dxe95aiVHQNO8EwNENsn9lLy7bnVWQ6xUBwIMk",
            "content-type": "application/json",
          },
        },
      );
      const data = await response.json();
      data.status == "success" && toast.success("Product added successfully");
      //  await getCart()
      setCartData(data);
      console.log(data);
      setIsLoading(false);
    } else {
      toast.error("You need to be logged in to add products to your cart");
      router.push("/login");
    }
  }
  return (
    <>
      {/* <CardFooter className='gap-2'> */}
      <Button onClick={addProductToCart} className="grow cursor-pointer">
        {isLoading ? <Loader className="animate-spin" /> : <ShoppingCart />} Add
        to cart
      </Button>
      {/* <p><HeartIcon/></p> */}

      {/* </CardFooter> */}
    </>
  );
}

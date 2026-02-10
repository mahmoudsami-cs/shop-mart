"use client";
import Image from "next/image";
import React, { useContext, useEffect, useRef, useState } from "react";
import nextlogo from "../../favicon.ico";
import { Button } from "@/components/ui/button";
import { Loader, Trash2 } from "lucide-react";
import { CartContext } from "@/components/context/cartContext";
import Loading from "@/app/loading";
import { CartResponse, Item } from "./../../interfaces/cart";
import toast from "react-hot-toast";
import Link from "next/link";
import { json } from "stream/consumers";
import Checkout from "@/components/checkout/Checkout";

export default function cart() {
  let { cartData, isLoading, getCart, setCartData } = useContext(CartContext);
  const [removingId, setRemovingId] = useState<null | string>(null);
  const [updatedId, setUpdatedId] = useState<null | string>(null);
  const [isCleared, setIsCleared] = useState<boolean>(false);
  if (
    typeof cartData?.data?.products[0]?.product == "string" ||
    cartData == null
  ) {
    getCart();
  }

  async function removeCartItem(productId: string) {
    setRemovingId(productId);
    const response = await fetch(
      "https://ecommerce.routemisr.com/api/v1/cart/" + productId,
      {
        method: "DELETE",
        body: JSON.stringify({ productId }),
        headers: {
          token:
            "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5M2RkMWZhMjAzN2YwZDI5MDQzNTc2NSIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY3MTIzMDAzLCJleHAiOjE3NzQ4OTkwMDN9.fMLQ8Dxe95aiVHQNO8EwNENsn9lLy7bnVWQ6xUBwIMk",
        },
      },
    );
    const data: CartResponse = await response.json();
    console.log(data);
    if (data.status == "success") {
      toast.success("product deleted successfully");
      setCartData(data);
    }
    setRemovingId(null);
  }

  async function updateCartItem(productId: string, count: number) {
    setUpdatedId(productId);
    const response = await fetch(
      "https://ecommerce.routemisr.com/api/v1/cart/" + productId,
      {
        method: "PUT",
        body: JSON.stringify({ count }),
        headers: {
          token:
            "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5M2RkMWZhMjAzN2YwZDI5MDQzNTc2NSIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY3MTIzMDAzLCJleHAiOjE3NzQ4OTkwMDN9.fMLQ8Dxe95aiVHQNO8EwNENsn9lLy7bnVWQ6xUBwIMk",
          "content-type": "application/json",
        },
      },
    );
    const data: CartResponse = await response.json();
    console.log(data);
    if (data.status == "success") {
      toast.success("product quantity updated successfully");
      setCartData(data);
    }
    setUpdatedId(null);
  }

  async function clearCart() {
    setIsCleared(true);
    const response = await fetch(
      "https://ecommerce.routemisr.com/api/v1/cart/",
      {
        method: "DELETE",

        headers: {
          token:
            "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5M2RkMWZhMjAzN2YwZDI5MDQzNTc2NSIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY3MTIzMDAzLCJleHAiOjE3NzQ4OTkwMDN9.fMLQ8Dxe95aiVHQNO8EwNENsn9lLy7bnVWQ6xUBwIMk",
        },
      },
    );
    const data: CartResponse = await response.json();
    console.log(data);
    if (data.message == "success") {
      setCartData(null);
    }
    setIsCleared(false);
  }

  return (
    <>
      {isLoading || typeof cartData?.data.products[0]?.product == "string" ? (
        <Loader />
      ) : cartData?.numOfCartItems! > 0 ? (
        <div className="container mx-auto">
          <div>
            <h1 className="pt-3 ">Shopping Cart</h1>
            <p className="text-muted-foreground">
              {cartData?.numOfCartItems} items in your cart
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
              <div className="lg:col-span-2 space-y-4">
                {cartData?.data?.products.map((item) => (
                  <div
                    key={item._id}
                    className="flex gap-4 rounded-xl border p-4 shadow-sm bg-card"
                  >
                    <Image
                      src={item.product.imageCover}
                      width={200}
                      height={200}
                      alt=""
                      className="w-24 h-24 rounded-lg object-cover md:w-28 md:h-28"
                    />
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                        <div>
                          <h3 className="font-semibold text-base md:text-lg line-clamp-2">
                            {item.product.title}
                          </h3>
                          <p className="text-muted-foreground text-sm mt-1">
                            {item.product.brand.name} .{" "}
                            {item.product.category.name}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">EGP {item.price}</div>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex gap-3 items-center">
                          <button
                            onClick={() =>
                              updateCartItem(item.product._id, item.count - 1)
                            }
                            className="size-6 border-2 rounded:lg  hover:bg-accent  "
                          >
                            -
                          </button>
                          <span> {item.count} </span>
                          <button
                            onClick={() =>
                              updateCartItem(item.product._id, item.count + 1)
                            }
                            className="size-6 border-2 rounded:lg  hover:bg-accent  "
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeCartItem(item.product._id)}
                          className="text-sm cursor-pointer flex text-destructive hove:underline items-center"
                        >
                          {removingId == item.product._id && (
                            <Loader className="animate-spin" />
                          )}{" "}
                          Remove{" "}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* order summary */}
              <div className="lg:col-span-1 sticky top-18">
                <div className="rounded-xl border p-5 shadow-sm">
                  <h2 className="text-lg font-semibold">Order Summary</h2>
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Subtotal : {cartData?.numOfCartItems} items
                      </span>
                      <span className="font-semibold">
                        {cartData?.data?.totalCartPrice} EGP
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Shipping
                      </span>
                      <span className="font-meduim text-emerald-600">Free</span>
                    </div>
                  </div>
                  <div className="my-4 border-1"></div>
                  <div className="flex items-center justify-between">
                    <span className="text-base font-semibold">Total</span>
                    <span className="text-base font-semibold">
                      {cartData?.data?.totalCartPrice} EGP
                    </span>
                  </div>
                  <Checkout cartId={cartData?.cartId!} />
                  <Link href={"/products"}>
                    <Button className="w-full text-lg mt-2">
                      Continue Shopping
                    </Button>
                  </Link>
                </div>
                <Button
                  onClick={() => clearCart()}
                  variant={"outline"}
                  className="mt-2 ms-auto text-destructive hover:text-destructive flex"
                >
                  <Trash2 /> Clear Cart
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="min-h-[75vh] flex flex-col justify-center items-center">
          <h2 className="text-2xl my-4">Your cart is empty...</h2>
          <Link href={"/products"}>
            <Button>Shop Now</Button>
          </Link>
        </div>
      )}
    </>
  );
}

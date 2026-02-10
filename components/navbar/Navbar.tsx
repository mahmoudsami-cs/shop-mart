"use client";
import React, { useContext } from "react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import {
  HeartIcon,
  HeartOff,
  HeartOffIcon,
  Loader,
  ShoppingCart,
  User,
} from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import { CartContext } from "../context/cartContext";
import { wishlistContext } from "../context/WishlistContext";

export default function Navbar() {
  const { cartData, isLoading } = useContext(CartContext);
  const { wishlistData } = useContext(wishlistContext);
  const session = useSession();
  console.log(session);
  return (
    <>
      <nav className="bg-gray-100 text-2xl font-semibold py-3 sticky top-0">
        <div className="container mx-auto">
          <div className="flex justify-between">
            <h1>
              <Link href={"/"}>ShopMart</Link>
            </h1>
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/products">Products</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/brands">Brands</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/categories">Categories</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            <div className="flex items-center gap-1">
              {session.status == "authenticated" && (
                <h2>Hi {session.data.user.name}</h2>
              )}
              <DropdownMenu>
                {session.status == "authenticated" && (
                  <div className="relative ">
                    <Link href={"/wishlist"}>
                      <HeartIcon />
                      {/* <Badge className="absolute -top-3 -end-3 h-5 min-w-5 rounded-full px-1 font-mono ">
         
         {isLoading?<Loader className='animate-spin'/>:wishlistData?.count}
       
        </Badge> */}
                    </Link>
                  </div>
                )}

                <DropdownMenuTrigger>
                  <User />
                </DropdownMenuTrigger>
                {session.status == "authenticated" && (
                  <div className="relative">
                    <Link href={"/cart"}>
                      <ShoppingCart />
                      <Badge className="absolute -top-3 -end-3 h-5 min-w-5 rounded-full px-1 font-mono ">
                        {isLoading ? (
                          <Loader className="animate-spin" />
                        ) : (
                          cartData?.numOfCartItems
                        )}
                      </Badge>
                    </Link>
                  </div>
                )}

                <DropdownMenuContent>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {session.status == "authenticated" ? (
                    <>
                      <Link href={"/allorders"}>
                        <DropdownMenuItem>Your Orders</DropdownMenuItem>
                      </Link>
                      <DropdownMenuItem
                        onClick={() => signOut({ callbackUrl: "/login" })}
                      >
                        LogOut
                      </DropdownMenuItem>
                    </>
                  ) : (
                    <>
                      <Link href={"/login"}>
                        <DropdownMenuItem>Login</DropdownMenuItem>
                      </Link>
                      <Link href={"/register"}>
                        <DropdownMenuItem>Register</DropdownMenuItem>
                      </Link>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

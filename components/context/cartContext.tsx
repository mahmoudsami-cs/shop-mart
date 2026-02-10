"use client";
import { createContext, ReactNode, useEffect, useState } from "react";

import { CartResponse } from "../../app/interfaces/cart";

export const CartContext = createContext<{
  cartData: CartResponse | null;
  setCartData: (value: CartResponse | null) => void;
  isLoading: boolean;
  setIsLoading: (value: boolean) => void;
  getCart: () => void;
}>({
  cartData: null,
  setCartData: () => {},
  isLoading: false,
  setIsLoading: () => {},
  getCart: () => {},
});

export default function CartContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [cartData, setCartData] = useState<CartResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function getCart() {
    setIsLoading(true);
    const response = await fetch(
      "https://ecommerce.routemisr.com/api/v1/cart",
      {
        headers: {
          token:
            "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5M2RkMWZhMjAzN2YwZDI5MDQzNTc2NSIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY3MTIzMDAzLCJleHAiOjE3NzQ4OTkwMDN9.fMLQ8Dxe95aiVHQNO8EwNENsn9lLy7bnVWQ6xUBwIMk",
        },
      },
    );

    const data: CartResponse = await response.json();
    setCartData(data);
    console.log(data);
    setIsLoading(false);
  }
  useEffect(() => {
    getCart();
  }, []);

  return (
    <CartContext.Provider
      value={{ cartData, setCartData, isLoading, setIsLoading, getCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

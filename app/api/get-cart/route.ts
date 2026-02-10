// import { CartResponse } from "@/interfaces"
import { NextResponse } from "next/server";
import { CartResponse } from "./../../interfaces/cart";

export async function GET() {
  const response = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
    headers: {
      token:
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5M2RkMWZhMjAzN2YwZDI5MDQzNTc2NSIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY3MTIzMDAzLCJleHAiOjE3NzQ4OTkwMDN9.fMLQ8Dxe95aiVHQNO8EwNENsn9lLy7bnVWQ6xUBwIMk",
    },
  });
  const data: CartResponse = await response.json();
  return NextResponse.json(data);
}

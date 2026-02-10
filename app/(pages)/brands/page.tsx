import { log } from "console";
import React from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { BrandI } from "./../../interfaces/brand";
import Link from "next/link";

export default async function Brands() {
  const response = await fetch("https://ecommerce.routemisr.com/api/v1/brands");
  const { data: Brands }: { data: BrandI[] } = await response.json();
  console.log(Brands);
  return (
    <>
      <h1 className="py-3 font-bold">Brands</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
        {Brands.map((brands) => (
          <Link href={"/brands/" + brands._id} key={brands._id}>
            <div>
              <Card>
                <CardHeader>
                  <Image src={brands.image} width={300} height={300} alt="" />
                </CardHeader>

                <CardFooter className=" flex justify-center">
                  <p>{brands.name}</p>
                </CardFooter>
              </Card>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

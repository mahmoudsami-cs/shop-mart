import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="p-10">
        <div className=" flex flex-col justify-center items-center  mt-10 gap-5">
          <h1 className="text-7xl font-bold">Welcome to ShopMart</h1>
          <p className="text-xl text-center text-gray-500 ">
            Discover the latest technology, fashion, and lifestyle products.
            Quality guaranteed with <br /> fast shipping and excellent customer
            service.
          </p>
          <div className="flex gap-4">
            <Link href={"/products"}>
              <Button className="text-lg p-6">Shop Now</Button>
            </Link>
            <Link href={"/categories"}>
              <Button className="text-lg p-6 bg-white border border-black text-black hover:bg-white hover:text-black">
                browser categories
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

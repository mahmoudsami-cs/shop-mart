import { Mail, MapPin, Phone } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

export default function Footer() {
  return <>
  <div className='pt-5 mt-5 pb-5'>
    <div className='mt-5 pt-5 border-b-2'></div>
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-2 pt-5 mb-5 pb-5'>
        
        <div className='flex flex-col gap-2 '>
            <h1 className='py-3 font-semibold text-xl'>ShopMart</h1>
            <p className=" text-muted-foreground ">Your one-stop destination for the latest technology, fashion, and lifestyle products. Quality guaranteed with fast shipping and excellent customer service.</p>
            <div className='flex gap-2'>
                <MapPin className='w-4 h-4'/>
                <p className=" text-muted-foreground ">123 Shop Street, Octoper City, DC 12345</p>
            </div>
            <div className='flex gap-2'>
                <Phone className='w-4 h-4'/>
                <p className=" text-muted-foreground ">(+20) 01093333333</p>
            </div>
            <div className='flex gap-2'>
                <Mail className='w-4 h-4'/>
                <p className=" text-muted-foreground ">support@shopmart.com</p>
            </div>
        </div>

        <div className='flex flex-col gap-2 '>
            <h1 className='py-3 font-semibold text-xl'>Shop</h1>
            <Link href={'/categories'}><p className=" text-muted-foreground ">Electronics</p></Link>
            <Link href={'/categories'}><p className=" text-muted-foreground ">Fashion</p></Link>
            <Link href={'/categories'}><p className=" text-muted-foreground ">Home & Garden</p></Link>
            <Link href={'/categories'}><p className=" text-muted-foreground ">Sports</p></Link>
            <Link href={'/categories'}><p className=" text-muted-foreground ">Deals</p></Link>
            
        </div>

         <div className='flex flex-col gap-2 '>
            <h1 className='py-3 font-semibold text-xl'>CUSTOMER SERVICE</h1>
            <Link href={'/'}><p className=" text-muted-foreground ">Contact Us</p></Link>
            <Link href={'/'}><p className=" text-muted-foreground ">Help Center</p></Link>
            <Link href={'/'}><p className=" text-muted-foreground ">Track Your Order</p></Link>
            <Link href={'/'}><p className=" text-muted-foreground ">Returns & Exchanges</p></Link>
            <Link href={'/'}><p className=" text-muted-foreground ">Size Guide</p></Link>
            
        </div>

        <div className='flex flex-col gap-2 '>
            <h1 className='py-3 font-semibold text-xl'>ABOUT</h1>
            <Link href={'/'}><p className=" text-muted-foreground ">About shopmart</p></Link>
            <Link href={'/'}><p className=" text-muted-foreground ">Careers</p></Link>
            <Link href={'/'}><p className=" text-muted-foreground ">Press</p></Link>
            <Link href={'/'}><p className=" text-muted-foreground ">Investor Relations</p></Link>
            <Link href={'/'}><p className=" text-muted-foreground ">Sustainability</p></Link>
            
        </div>

        <div className='flex flex-col gap-2 '>
            <h1 className='py-3 font-semibold text-xl'>POLICIES</h1>
            <Link href={'/'}><p className=" text-muted-foreground ">Privacy Policy</p></Link>
            <Link href={'/'}><p className=" text-muted-foreground ">Terms of Service</p></Link>
            <Link href={'/'}><p className=" text-muted-foreground ">Cookie Policy</p></Link>
            <Link href={'/'}><p className=" text-muted-foreground ">Shipping Policy</p></Link>
            <Link href={'/'}><p className=" text-muted-foreground ">Refund Policy</p></Link>
            
        </div>
    </div>
  </div>
  
  </>
}

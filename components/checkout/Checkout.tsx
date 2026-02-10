'use client'
import React, { useContext, useRef } from 'react'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from '../ui/button'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import toast from 'react-hot-toast'
import { CartContext } from '../context/cartContext'

export default function Checkout({cartId} :{cartId:string}) {
 let {cartData,setCartData,getCart}= useContext(CartContext)
    let detailsInput = useRef<HTMLInputElement | null>(null)
    let cityInput = useRef<HTMLInputElement | null>(null)
    let phoneInput = useRef<HTMLInputElement | null>(null)

    async function checkOutSession(){
      const shippingAddress = {
        details:detailsInput.current?.value,
        city:cityInput.current?.value,
        phone:phoneInput.current?.value
      }
      const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`,{
        method:'POST',
        body:JSON.stringify({shippingAddress}),
        headers:{
            token:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5M2RkMWZhMjAzN2YwZDI5MDQzNTc2NSIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY3MTIzMDAzLCJleHAiOjE3NzQ4OTkwMDN9.fMLQ8Dxe95aiVHQNO8EwNENsn9lLy7bnVWQ6xUBwIMk",
            'content-type':'application/json'
          }
      })
      const data = await response.json()
      console.log(data);
      if(data.status == 'success'){
        window.location.href= data.session.url
      }
      
    }

  async  function cashCheckout(){
        const shippingAddress = {
        details:detailsInput.current?.value,
        city:cityInput.current?.value,
        phone:phoneInput.current?.value
      }
      const response = await fetch('https://ecommerce.routemisr.com/api/v1/orders/'+cartId,{
        method:'POST',
        body:JSON.stringify({shippingAddress}),
        headers:{
          token:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5M2RkMWZhMjAzN2YwZDI5MDQzNTc2NSIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY3NDgwNzE3LCJleHAiOjE3NzUyNTY3MTd9.wFGMC3CwtAqVrUpRUYrmAXs7b4TvCSySWYN2gH8pi6I',
          'content-type':'application/json'

        }
      })
      const data = await response.json()
      console.log(data);
      if(data.status == 'success'){
        toast.success('Order Created successfully')
        setCartData(null)
        getCart()
        
      }
      
      }
  return <>
  <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button className='w-full text-lg mt-4' variant="outline">Proceed to Checkout</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add Address</DialogTitle>
            <DialogDescription>
              Add a shipping address for your deliveries.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name-1">City</Label>
              <Input ref={cityInput} id="City" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="username-1">Details</Label>
              <Input ref={detailsInput} id="Details"  />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="username-1">Phone</Label>
              <Input ref={phoneInput} id="Phone "  />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" onClick={()=> checkOutSession()}>Visa</Button>
            <Button type="submit" onClick={()=> cashCheckout()}>Cash</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  </>
}

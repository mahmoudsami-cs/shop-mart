'use client'
import React, { useContext, useEffect, useState } from 'react'
import { CartContext } from '@/components/context/cartContext';
import { orderI } from '@/app/interfaces';
import { useSession } from 'next-auth/react';


export default  function AllOrders() {
  const [ordersData, setOrdersData] = useState<orderI[]>([])
  const [isLoading, setIsLoading] = useState(false)
  let {cartData}=  useContext(CartContext)
  
  async function getUserOrders(){
    setIsLoading(true)
    let userId = cartData?.data._id
    console.log(cartData?.data._id);
    

    
  
  const response = await   fetch('https://ecommerce.routemisr.com/api/v1/orders/user/'+userId)
 const data:orderI[] = await response.json();
 setOrdersData(data)
 console.log(data);
 
 console.log('hi',data[0].isPaid);
 
 setIsLoading(false)
  }

  useEffect(() => {
     
      if (cartData?.data._id) {
    getUserOrders()
  }
  
    console.log('orders updated:', ordersData)
  }, [])
   
  return <>
  <h1 className='text-2xl font-semibold mt-5'>Your Orders:</h1>
<div className='lg:col-span-2 space-y-4 mt-5'>

  {ordersData?.map((order) => (
    <div key={order.id} className='flex gap-4 rounded-xl border p-4 shadow-sm bg-card'>
      
      <div className='flex-1'>
        <div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3'>
          <div>
            <h2 className='font-semibold text-base md:text-lg line-clamp-2'>Order: #{order.id}</h2>
            <p className='text-muted-foreground text-sm mt-1'>Order Date: {order.createdAt}</p>
            <p className='text-muted-foreground text-sm mt-1'>Payment Method: {order.paymentMethodType}{order.isPaid}</p>
            <p className='text-muted-foreground text-sm mt-1'>Is delivered?: {order.isDelivered}</p>
            <p className='text-muted-foreground text-sm mt-1'>Total Price: {order.totalOrderPrice}</p>
          </div>

          
        </div>

      </div>

    </div>
  ))}

</div>

  </>
}

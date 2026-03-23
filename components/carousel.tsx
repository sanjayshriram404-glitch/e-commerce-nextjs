"use client"
import Stripe from "stripe"
import { Card, CardContent, CardTitle } from "./ui/card"
import { useEffect, useState } from "react"
import Image from "next/image";

interface Props{
    products:Stripe.Product[];
}
export const Carousel=({products}:Props)=>{
    const [current,setCurrent]=useState<number>(0)
    useEffect(()=> {
        const interval=setInterval(()=>{
            setCurrent((prev)=>(prev+1)%products.length)
        },3000)

        return ()=>clearInterval(interval)

    },[products.length])
    const currentProduct=products[current];
    const price=currentProduct.default_price as Stripe.Price;


     

return (
    /* We set a max-width and change padding to make it smaller */
    <Card className="group overflow-hidden rounded-lg border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:shadow-md max-w-[200px] mx-auto">
      
      
      {currentProduct.images?.[0] && (
        <div className="relative aspect-square w-full overflow-hidden bg-slate-50">
          <Image 
            alt={currentProduct.name} 
            src={currentProduct.images[0]} 
            fill
            sizes="200px"
            style={{ objectFit: 'contain' }} // 'contain' is better for jerseys to see the whole kit
            className="p-2 transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      {/* 2. Reduced padding from p-4 to p-2.5 */}
      <CardContent className="p-2.5">
        <CardTitle className="line-clamp-1 text-sm font-semibold text-blue-600">
          {currentProduct.name}
        </CardTitle>
        
        {price?.unit_amount && (
          <div className="mt-1">
            <p className="text-sm font-bold text-slate-900">
              Rs {(price.unit_amount / 100).toFixed(2)}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
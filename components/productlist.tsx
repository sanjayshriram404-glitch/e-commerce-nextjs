"use client"
import Stripe from "stripe"
import { ProductCard } from "./productcard";
import { useState } from "react";

interface Props{
    products:Stripe.Product[];
}


export const ProductList= ({products}:Props)=>{
    const [searchTerm,setSearchTerm]= useState<string>("")

    const filteredProduct=products.filter((product)=>{
        const term=searchTerm.toLowerCase()
        const nameMatch=product.name.toLowerCase().includes(term)
        const descriptionMatch=product.description ? product.description.toLowerCase().includes(term):false

        return nameMatch || descriptionMatch;




         
    })


    return (

  <div className="space-y-8">
    
    <div className="flex items-center max-w-md">
      <div className="relative w-full">
        <input 
          type="text" 
          value={searchTerm}
          onChange={(e)=>setSearchTerm(e.target.value)}
          placeholder="Search Product..." 
          className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
        />
        
      </div>
    </div>

    {/* Products Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {filteredProduct.map((product, key) => (
        <div key={key} className="flex justify-center">
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  </div>
)

}
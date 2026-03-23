import Image from "next/image";
import styles from "./page.module.css"
import {stripe} from "@/lib/stripe"
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Carousel } from "@/components/carousel";

export default async function Home() {
  const products = await stripe.products.list({
    expand:["data.default_price"],
    limit:3
  })
  
  

  return (
  <div className="flex flex-col gap-y-12">
    
    <section className="relative overflow-hidden bg-slate-50 py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          
          
          <div className="flex flex-col items-center space-y-6 text-center lg:items-start lg:text-left">
            <div className="space-y-4">
              <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
                Welcome to my site
              </h2>
              <p className="mx-auto max-w-[500px] text-lg text-slate-600 md:text-xl lg:mx-0">
                Discover the latest jerseys. From match-day kits to vintage classics, find the gear that moves with you.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild variant="default" className="h-12 px-8 text-lg font-medium shadow-lg hover:shadow-xl transition-all">
                <Link href="/products">Browse All Products</Link>
              </Button>
            </div>
          </div>

          
          <div className="relative flex justify-center lg:justify-end">
            
            <div className="absolute -z-10 h-64 w-64 rounded-full bg-blue-100 blur-3xl opacity-70 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            
            <Image 
              alt="banner image" 
              width={450} 
              height={450} 
              src={products.data[0].images[0]}
              className="rounded-2xl object-cover shadow-2xl transition-transform duration-500 hover:scale-[1.02]"
              priority
            />
          </div>
        </div>
      </div>
    </section>

    
    <section className="container mx-auto px-4 pb-20">
      <Carousel products={products.data} />
    </section>
  </div>
)}

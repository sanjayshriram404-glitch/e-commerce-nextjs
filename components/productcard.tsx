import Link from "next/link";
import Stripe from "stripe"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import Image from "next/image";
interface Props{
    product:Stripe.Product;
}


export const ProductCard= ({product}:Props)=>{
    const price=product.default_price as Stripe.Price;
   return (
  <Link href={`/products/${product.id}`} className="group w-full max-w-[240px]">
    <Card className="h-full overflow-hidden border-none bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {/* Image Container */}
      {product.images?.[0] && (
        
        <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
          <Image 
            alt={product.name} 
            src={product.images[0]} 
            fill
            sizes="240px"
            style={{ objectFit: 'contain' }}
            className="p-4 transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      )}

      {/* Content Section */}
      <CardHeader className="p-3 space-y-1">
        <CardTitle className="text-sm font-bold text-slate-900 line-clamp-1 group-hover:text-blue-600">
          {product.name}
        </CardTitle>
        
        <CardContent className="p-0">
          {product.description && (
            <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
              {product.description}
            </p>
          )}
          
          {price && price.unit_amount && (
            <p className="mt-2 text-md font-black text-slate-900">
              Rs {(price.unit_amount / 100).toFixed(2)}
            </p>
          )}
        </CardContent>
      </CardHeader>
    </Card>
  </Link>
)

}
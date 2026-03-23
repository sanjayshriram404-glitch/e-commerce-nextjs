import { ProductList } from "@/components/productlist";
import { stripe } from "@/lib/stripe";

export default async function ProductsPage() {
  const products = await stripe.products.list({
    expand:["data.default_price"],
    
  })
  return (
  <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-8">
        All Products
      </h1>
      <ProductList products={products.data} />
    </div>
  </main>
)

}
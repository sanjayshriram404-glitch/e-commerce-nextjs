"use client"
import Stripe from "stripe"
import Image from "next/image"
import { Button } from "./ui/button";
import { useCartStore } from "@/store/cart-store";
import { Minus, Plus, ShoppingBag } from "lucide-react"; // Optional: Adding icons for flair

interface Props {
    product: Stripe.Product
}

export const ProductDetail = ({ product }: Props) => {
    const price = product.default_price as Stripe.Price;
    const { items, addItem, removeItem } = useCartStore();
    const cartItem = items.find((item) => item.id == product.id)
    const quantity = cartItem ? cartItem.quantity : 0;

    const onAddItem = () => {
        addItem({
            id: product.id,
            name: product.name,
            price: price.unit_amount as number,
            imageUrl: product.images ? product.images[0] : null,
            quantity: 1,
        })
    }

    return (
        <section className="container mx-auto px-4 py-12 md:py-24">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                
                {/* --- Left: Image Section --- */}
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-50 border border-slate-100 group">
                    {product.images?.[0] ? (
                        <Image
                            alt={product.name}
                            src={product.images[0]}
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-contain p-8 transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center text-slate-400">
                            No Image Available
                        </div>
                    )}
                </div>

                {/* --- Right: Product Info --- */}
                <div className="flex flex-col space-y-6">
                    <header className="space-y-2">
                        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
                            {product.name}
                        </h1>
                        {price && price.unit_amount && (
                            <p className="text-2xl font-semibold text-emerald-600">
                                Rs {(price.unit_amount / 100).toFixed(2)}
                            </p>
                        )}
                    </header>

                    <div className="h-px bg-slate-200 w-full" />

                    <div className="space-y-4">
                        <h3 className="text-sm font-medium uppercase tracking-wider text-slate-500">Description</h3>
                        <p className="text-slate-600 leading-relaxed">
                            {product.description || "No description provided for this item."}
                        </p>
                    </div>

                    {/* --- Controls & Cart --- */}
                    <div className="space-y-4 pt-4">
                        <div className="flex items-center space-x-4">
                            <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-white shadow-sm">
                                <Button 
                                    onClick={() => removeItem(product.id)} 
                                    variant="ghost" 
                                    size="icon"
                                    className="h-10 w-10 rounded-none hover:bg-slate-50"
                                    disabled={quantity === 0}
                                >
                                    <Minus className="h-4 w-4" />
                                </Button>
                                <span className="w-12 text-center font-medium text-slate-900">
                                    {quantity}
                                </span>
                                <Button 
                                    onClick={onAddItem} 
                                    variant="ghost" 
                                    size="icon"
                                    className="h-10 w-10 rounded-none hover:bg-slate-50"
                                >
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </div>
                            
                            <Button 
                                onClick={onAddItem}
                                className="flex-1 h-11 bg-slate-900 hover:bg-slate-800 text-white transition-all active:scale-95"
                            >
                                <ShoppingBag className="mr-2 h-4 w-4" />
                                Add to Cart
                            </Button>
                        </div>
                        
                        <p className="text-xs text-slate-400">
                            Free shipping on orders over Rs 2000. Easy 30-day returns.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
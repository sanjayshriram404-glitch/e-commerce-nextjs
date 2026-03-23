"use client"
import { useCartStore } from "@/store/cart-store"
import { createCheckoutSession } from "./checkout-action"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Loader2, ShieldCheck, Trash2 } from "lucide-react"

export default function CheckoutPage() {
  const { items, removeItem, addItem, clearCart } = useCartStore()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const shipping = 9.99
  const total = subtotal + shipping

  const handleStripeCheckout = async () => {
    try {
      setLoading(true)
      setError(null)

      const result = await createCheckoutSession(items)

      if (result.error) {
        setError(result.error)
        return
      }

      if (result.url) {
        window.location.href = result.url
      }
    } catch (err) {
      setError("Something went wrong. Please try again.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  // ✅ Empty Cart
  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <div className="bg-gray-100 rounded-full p-8 mb-6">
          <svg className="h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
        <p className="text-gray-500 mb-6">Looks like you haven't added anything yet.</p>
        <Link href="/products"
          className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition">
          Browse Products
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-10 max-w-6xl">
        <h1 className="text-3xl font-bold mb-2">Checkout</h1>
        <p className="text-gray-500 mb-8">Review your order and proceed to secure payment</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* LEFT — Cart Items */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">
                  Order Items ({items.length})
                </h2>
                {/* Clear Cart */}
                <button
                  onClick={clearCart}
                  className="text-xs text-red-400 hover:text-red-600 transition"
                >
                  Clear Cart
                </button>
              </div>

              <div className="space-y-4 max-h-[480px] overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.id}
                    className="flex items-center gap-4 pb-4 border-b last:border-0 last:pb-0">

                    {/* Image */}
                    <div className="relative h-20 w-20 flex-shrink-0 rounded-xl overflow-hidden bg-gray-100">
                      {item.imageUrl ? (
                        <Image
                          src={item.imageUrl}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        // fallback if imageUrl is null
                        <div className="h-full w-full flex items-center justify-center text-gray-300">
                          <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                              d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909" />
                          </svg>
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm leading-tight truncate">{item.name}</p>
                      <p className="text-blue-600 font-semibold mt-1">Rs{(item.price/100).toFixed(2)}</p>

                      {/* Quantity Controls — using addItem & removeItem */}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => removeItem(item.id)} // ← removes 1
                          className="h-7 w-7 rounded-lg border text-gray-600 hover:bg-gray-50
                            flex items-center justify-center font-medium transition"
                        >−</button>
                        <span className="text-sm font-medium w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => addItem({ ...item, quantity: 1 })} // ← adds 1
                          className="h-7 w-7 rounded-lg border text-gray-600 hover:bg-gray-50
                            flex items-center justify-center font-medium transition"
                        >+</button>
                      </div>
                    </div>

                    {/* Total + Full Remove */}
                    <div className="text-right flex flex-col items-end gap-2">
                      <p className="font-bold">Rs{((item.price * item.quantity)/100).toFixed(2)}</p>
                      {/* removes entire item regardless of quantity */}
                      <button
                        onClick={() => {
                          for (let i = 0; i < item.quantity; i++) {
                            removeItem(item.id)
                          }
                        }}
                        className="text-red-400 hover:text-red-600 transition"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Note */}
            <div className="bg-blue-50 rounded-2xl p-4 text-sm text-blue-700">
              🚚 Shipping options will be selected on the next page.
            </div>
          </div>

          {/* RIGHT — Summary + Pay */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

              {/* Price Breakdown */}
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({items.reduce((a, i) => a + i.quantity, 0)} items)</span>
                  <span>Rs{(subtotal/100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Estimated Shipping</span>
                  <span>Rs{shipping.toFixed(2)}+</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax</span>
                  <span>Calculated at next step</span>
                </div>
                <div className="border-t pt-3 flex justify-between font-bold text-base">
                  <span>Estimated Total</span>
                  <span className="text-blue-600">Rs{(total/100).toFixed(2)}+</span>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="mt-4 bg-red-50 border border-red-200 text-red-600
                  text-sm rounded-xl px-4 py-3">
                  ⚠️ {error}
                </div>
              )}

              {/* Stripe Button */}
              <button
                onClick={handleStripeCheckout}
                disabled={loading}
                className="mt-6 w-full bg-blue-600 text-white py-4 rounded-xl font-semibold
                  hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed
                  flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Redirecting to Stripe...
                  </>
                ) : (
                  <>
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z" />
                    </svg>
                    Pay with Stripe
                  </>
                )}
              </button>

              {/* Security */}
              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
                <ShieldCheck className="h-4 w-4 text-green-500" />
                256-bit SSL encrypted · Powered by Stripe
              </div>
            </div>

            {/* Accepted Cards */}
            <div className="bg-white rounded-2xl shadow-sm p-4">
              <p className="text-xs text-gray-400 text-center mb-3">Accepted Payment Methods</p>
              <div className="flex items-center justify-center gap-3">
                {["Visa", "MC", "Amex", "Apple Pay", "Google Pay"].map((method) => (
                  <span key={method}
                    className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded font-medium">
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
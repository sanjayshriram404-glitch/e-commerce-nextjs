import Link from "next/link"

export default function CancelPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <div className="bg-red-100 rounded-full p-6 mb-4">
        <svg className="h-12 w-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </div>
      <h1 className="text-3xl font-bold mb-2">Payment Cancelled</h1>
      <p className="text-gray-500 mb-8">Your order was not placed. Your cart is still saved.</p>
      <Link href="/checkout"
        className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition">
        Try Again
      </Link>
    </div>
  )
}
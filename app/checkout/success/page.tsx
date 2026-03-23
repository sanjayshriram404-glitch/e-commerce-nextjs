import { getCheckoutSession } from "../checkout-action"
import Link from "next/link"

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: { session_id: string }
}) {
  const { session } = await getCheckoutSession(searchParams.session_id)

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <div className="bg-green-100 rounded-full p-6 mb-4">
        <svg className="h-12 w-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h1 className="text-3xl font-bold mb-2">Payment Successful!</h1>
      <p className="text-gray-500 mb-2">
        Thank you{session?.customer_details?.name ? `, ${session.customer_details.name}` : ""}!
      </p>
      <p className="text-gray-400 text-sm mb-8">
        A confirmation has been sent to {session?.customer_details?.email}
      </p>
      <Link href="/products"
        className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition">
        Continue Shopping
      </Link>
    </div>
  )
}
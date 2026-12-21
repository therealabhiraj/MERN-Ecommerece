import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchOrderById } from '../../features/order/orderSlice'
import { FiArrowRight, FiCheck, FiPackage } from 'react-icons/fi'

function OrderConfirmationPage() {
  const { orderId } = useParams()
  const dispatch = useDispatch()
  const { order, isLoading, error } = useSelector(state => state.orders)
  const currentOrder = order?._id === orderId ? order : null

  useEffect(() => {
    dispatch(fetchOrderById(orderId))
  }, [dispatch, orderId])

  if (!currentOrder && isLoading) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <div className="h-72 animate-pulse rounded-3xl bg-slate-200" />
      </main>
    )
  }

  if (!currentOrder) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-slate-900">We couldn’t find that order.</h1>
        <p role="alert" className="mt-2 text-sm text-slate-500">{error || 'Check that you are signed in with the account used to place the order.'}</p>
        <Link to="/" className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-600">
          Return to store <FiArrowRight />
        </Link>
      </main>
    )
  }

  const shippingAddress = currentOrder.shippingAddress

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="bg-emerald-50 px-6 py-10 text-center sm:px-10">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl text-emerald-700">
            <FiCheck />
          </span>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Order confirmed</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Thank you for your order!</h1>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-600">
            Your order has been placed successfully. We’ll get it ready and keep you updated.
          </p>
          <p className="mt-5 text-sm text-slate-500">
            Order number <span className="font-semibold text-slate-800">#{currentOrder._id}</span>
          </p>
        </div>

        <div className="p-6 sm:p-9">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Order status</p>
              <p className="mt-2 inline-flex items-center gap-2 font-semibold text-slate-800">
                <FiPackage className="text-amber-700" /> {currentOrder.orderStatus}
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Placed {new Date(currentOrder.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Delivering to</p>
              {shippingAddress ? (
                <address className="mt-2 not-italic text-sm leading-6 text-slate-700">
                  <span className="block font-semibold">{shippingAddress.houseNo}</span>
                  {[shippingAddress.streetName, shippingAddress.area, shippingAddress.state, shippingAddress.pin]
                    .filter(Boolean)
                    .join(', ')}
                </address>
              ) : (
                <p className="mt-2 text-sm text-slate-500">Address details are unavailable.</p>
              )}
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-lg font-semibold text-slate-900">Order details</h2>
            <ul className="mt-4 divide-y divide-slate-100">
              {currentOrder.items.map((item, index) => {
                const product = item.product
                const unitPrice = item.priceAtPurchase ?? product?.feature?.finalPrice ?? 0
                return (
                  <li key={item._id || `${product?._id}-${index}`} className="flex items-center gap-4 py-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-2">
                      {product?.feature?.mainImage ? (
                        <img src={product.feature.mainImage} alt={product.name || 'Ordered product'} className="h-full w-full object-contain" />
                      ) : (
                        <FiPackage className="text-xl text-slate-300" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 font-medium text-slate-800">{product?.name || 'Product'}</p>
                      <p className="mt-1 text-sm text-slate-500">Qty: {item.quantity} · ₹{unitPrice} each</p>
                    </div>
                    <p className="shrink-0 font-semibold text-slate-900">₹{(unitPrice * item.quantity).toFixed(2)}</p>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="mt-4 border-t border-slate-100 pt-5">
            <div className="flex justify-between text-sm text-slate-500">
              <span>Items ({currentOrder.items.length})</span>
              <span>₹{Number(currentOrder.totalAmount).toFixed(2)}</span>
            </div>
            <div className="mt-3 flex justify-between text-lg font-bold text-slate-900">
              <span>Total paid</span>
              <span>₹{Number(currentOrder.totalAmount).toFixed(2)}</span>
            </div>
          </div>

          <Link to="/" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-amber-600 sm:w-auto">
            Continue shopping <FiArrowRight />
          </Link>
        </div>
      </section>
    </main>
  )
}

export default OrderConfirmationPage

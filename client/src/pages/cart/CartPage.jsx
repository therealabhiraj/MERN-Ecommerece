import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { FiArrowLeft, FiCheckCircle, FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi'
import {
  fetchAllProductFromCart,
  updateProductQuantityInCart,
  deleteProductFromCart
} from '../../features/cart/cartSlice'

function CartPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { cart, isLoading, error } = useSelector(state => state.carts)
  const items = cart?.items || []
  const total = items.reduce((sum, item) => sum + Math.ceil((item?.product?.feature?.finalPrice || 0) * (item?.quantity || 0)), 0)

  useEffect(() => {
    dispatch(fetchAllProductFromCart())
  }, [dispatch])

  const updateQuantity = (product, quantity) => {
    dispatch(updateProductQuantityInCart({ productId: product.product._id, quantity }))
  }

  const removeProduct = (product) => {
    dispatch(deleteProductFromCart(product.product._id))
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-amber-700">
        <FiArrowLeft /> Continue shopping
      </Link>
      <div className="mb-8 mt-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">Your picks</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Shopping cart</h1>
        </div>
        <p className="text-sm text-slate-500">{items.length} {items.length === 1 ? 'item' : 'items'}</p>
      </div>

      {error && <p role="alert" className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      {items.length === 0 && !isLoading ? (
        <section className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 text-3xl text-amber-700">♡</div>
          <h2 className="mt-5 text-xl font-semibold text-slate-900">Your cart is waiting for something good.</h2>
          <p className="mt-2 text-sm text-slate-500">Take a look around and add a find you love.</p>
          <button type="button" onClick={() => navigate('/')} className="mt-6 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-600">
            Browse products
          </button>
        </section>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
          <section className="space-y-4">
            {isLoading && items.length === 0 && <div className="h-36 animate-pulse rounded-2xl bg-slate-200" />}
            {items.map((item) => {
              const product = item?.product
              const price = Math.ceil(product?.feature?.finalPrice || 0)
              return (
                <article key={product?._id} className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5">
                  <button type="button" onClick={() => navigate(`/product/${product?._id}`)} className="flex h-36 shrink-0 items-center justify-center rounded-2xl bg-slate-50 p-3 sm:h-32 sm:w-32">
                    <img src={product?.feature?.mainImage} alt={product?.name || 'Product'} className="h-full w-full object-contain" />
                  </button>
                  <div className="min-w-0 flex-1">
                    <button type="button" onClick={() => navigate(`/product/${product?._id}`)} className="line-clamp-2 text-left font-semibold text-slate-900 transition hover:text-amber-700">
                      {product?.name}
                    </button>
                    <p className="mt-2 text-sm text-slate-500">Ships from eStore</p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700"><FiCheckCircle /> Eligible for free shipping</p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                      <div className="inline-flex items-center rounded-full border border-slate-200">
                        <button type="button" aria-label="Decrease quantity" disabled={item.quantity <= 1} onClick={() => updateQuantity(item, item.quantity - 1)} className="p-2.5 text-slate-600 transition hover:text-amber-700 disabled:opacity-40">
                          <FiMinus />
                        </button>
                        <span className="min-w-8 text-center text-sm font-semibold">{item.quantity}</span>
                        <button type="button" aria-label="Increase quantity" onClick={() => updateQuantity(item, item.quantity + 1)} className="p-2.5 text-slate-600 transition hover:text-amber-700">
                          <FiPlus />
                        </button>
                      </div>
                      <button type="button" onClick={() => removeProduct(item)} className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-red-600">
                        <FiTrash2 /> Remove
                      </button>
                    </div>
                  </div>
                  <p className="text-lg font-bold text-slate-900 sm:self-start">₹{price * item.quantity}</p>
                </article>
              )
            })}
          </section>

          <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-36">
            <h2 className="text-lg font-semibold text-slate-900">Order summary</h2>
            <div className="mt-5 flex justify-between text-sm text-slate-500">
              <span>Subtotal ({items.length} {items.length === 1 ? 'item' : 'items'})</span>
              <span className="font-medium text-slate-800">₹{total}</span>
            </div>
            <div className="mt-3 flex justify-between text-sm text-slate-500">
              <span>Shipping</span><span className="font-medium text-emerald-700">Free</span>
            </div>
            <div className="my-5 border-t border-slate-100" />
            <div className="flex justify-between text-base font-semibold text-slate-900">
              <span>Total</span><span>₹{total}</span>
            </div>
            <button type="button" disabled={items.length === 0} onClick={() => navigate('/checkout')} className="mt-6 w-full rounded-full bg-amber-400 px-5 py-3.5 text-sm font-bold text-slate-900 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-50">
              Continue to checkout
            </button>
            <p className="mt-4 text-center text-xs text-slate-400">Taxes included where applicable</p>
          </aside>
        </div>
      )}
    </main>
  )
}

export default CartPage

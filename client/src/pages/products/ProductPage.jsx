import React, { useEffect } from 'react'
import { fetchProductById } from '../../features/product/productSlice'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { addProductToCart } from '../../features/cart/cartSlice'
import { useForm } from 'react-hook-form'
import { FiArrowLeft, FiCheckCircle, FiTruck } from 'react-icons/fi'

function ProductPage() {
  const { productId } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { product, isLoading, error } = useSelector(state => state.products)
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: { quantity: 1 } })
  const discountPercentage = product?.feature?.discountPercentage ?? product?.feature?.discountPrcentage

  useEffect(() => {
    dispatch(fetchProductById(productId))
  }, [dispatch, productId])

  const handleAddToCart = async (data) => {
    await dispatch(addProductToCart({ productId, quantity: Number(data.quantity) }))
  }

  if (isLoading && product?._id !== productId) {
    return <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><div className="grid gap-8 lg:grid-cols-2"><div className="h-[28rem] animate-pulse rounded-3xl bg-slate-200" /><div className="h-96 animate-pulse rounded-3xl bg-slate-200" /></div></main>
  }

  if (error && product?._id !== productId) {
    return <main className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8"><p role="alert" className="text-red-700">{error}</p><button type="button" onClick={() => navigate('/')} className="mt-5 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white">Back to store</button></main>
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <button type="button" onClick={() => navigate(-1)} className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-amber-700">
        <FiArrowLeft /> Back
      </button>
      <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section>
          <div className="flex min-h-[360px] items-center justify-center rounded-3xl bg-white p-8 shadow-sm sm:min-h-[520px]">
            <img src={product?.feature?.mainImage} alt={product?.name || 'Product'} className="max-h-[460px] w-full object-contain" />
          </div>
          {product?.feature?.images?.length > 0 && (
            <ul className="mt-4 flex gap-3 overflow-x-auto">
              {product.feature.images.map((image, index) => (
                <li key={`${image}-${index}`} className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white p-2">
                  <img src={image} alt={`${product?.name} view ${index + 1}`} className="h-full w-full object-contain" />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">A good find</p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-slate-900">{product?.name}</h1>
          <div className="mt-5 flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-bold text-slate-900">₹{product?.feature?.finalPrice}</span>
            {product?.feature?.initialPrice && (
              <span className="text-base text-slate-400 line-through">₹{product.feature.initialPrice}</span>
            )}
            {discountPercentage > 0 && (
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">{discountPercentage}% off</span>
            )}
          </div>
          <div className="my-6 border-t border-slate-100" />
          {product?.feature?.color && <p className="text-sm text-slate-600"><span className="font-semibold text-slate-800">Color:</span> {product.feature.color}</p>}
          {product?.feature?.size?.length > 0 && (
            <div className="mt-5">
              <p className="mb-2 text-sm font-semibold text-slate-800">Available sizes</p>
              <ul className="flex flex-wrap gap-2">
                {product.feature.size.map((size, index) => <li key={`${size}-${index}`} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700">{size}</li>)}
              </ul>
            </div>
          )}
          {product?.feature?.description && <p className="mt-6 whitespace-pre-line text-sm leading-7 text-slate-600">{product.feature.description}</p>}

          <div className="mt-7 rounded-2xl bg-slate-50 p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-slate-800"><FiTruck className="text-amber-700" /> Free delivery available</p>
            <p className="mt-2 flex items-center gap-2 text-xs text-slate-500"><FiCheckCircle className="text-emerald-600" /> Eligible for return</p>
            {product?.productOwner?.name && <p className="mt-2 text-xs text-slate-500">Sold by {product.productOwner.name}</p>}
          </div>

          <form onSubmit={handleSubmit(handleAddToCart)} className="mt-6">
            <label htmlFor="quantity" className="mb-2 block text-sm font-medium text-slate-700">Quantity</label>
            <input id="quantity" type="number" min="1" {...register('quantity', { required: true, valueAsNumber: true, min: 1 })} className="w-24 rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100" />
            {errors.quantity && <p role="alert" className="mt-1 text-xs text-red-600">Choose a quantity of at least one.</p>}
            <button type="submit" className="mt-4 w-full rounded-full bg-amber-400 px-5 py-3.5 text-sm font-bold text-slate-900 transition hover:bg-amber-300">
              Add to cart
            </button>
          </form>
        </section>
      </div>
    </main>
  )
}

export default ProductPage

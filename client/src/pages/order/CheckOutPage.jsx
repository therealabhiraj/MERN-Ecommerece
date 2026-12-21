import React, { useEffect } from 'react'
import { createOrder } from '../../features/order/orderSlice'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { fetchAddressByUser } from '../../features/address/addressSlice'
import { useForm } from 'react-hook-form'
import { FiArrowLeft, FiMapPin, FiShield } from 'react-icons/fi'

function CheckOutPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { cart } = useSelector(state => state.carts)
  const { addressesByUser, isLoading: addressesLoading, error: addressError } = useSelector(state => state.addresses)
  const { isCreating: orderLoading, error: orderError } = useSelector(state => state.orders)
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm({ defaultValues: { shippingAddress: '' } })

  const selectedAddress = watch('shippingAddress')
  const items = cart?.items || []
  const total = items.reduce((sum, item) => sum + Math.ceil((item?.product?.feature?.finalPrice || 0) * (item?.quantity || 0)), 0)

  useEffect(() => {
    dispatch(fetchAddressByUser())
  }, [dispatch])

  const handlePlaceOrder = async (formData) => {
    if (!formData.shippingAddress) return
    const result = await dispatch(createOrder({ addressId: formData.shippingAddress }))
    if (createOrder.fulfilled.match(result)) {
      navigate(`/order-success/${result.payload._id}`)
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <button type="button" onClick={() => navigate('/cart')} className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-amber-700">
        <FiArrowLeft /> Back to cart
      </button>
      <div className="mb-8 mt-5">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">One last step</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Checkout</h1>
      </div>

      <form onSubmit={handleSubmit(handlePlaceOrder)} className="grid items-start gap-6 lg:grid-cols-[1fr_360px]">
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-6 flex items-start gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 text-amber-700"><FiMapPin /></span>
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Shipping address</h2>
              <p className="mt-1 text-sm text-slate-500">Choose where you’d like your order delivered.</p>
            </div>
          </div>

          {addressError && <p role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{addressError}</p>}
          {orderError && <p role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{orderError}</p>}

          {addressesLoading && addressesByUser.length === 0 ? (
            <div className="h-28 animate-pulse rounded-2xl bg-slate-100" />
          ) : addressesByUser?.length > 0 ? (
            <ul className="space-y-3">
              {addressesByUser.map((address) => (
                <li key={address._id}>
                  <label className={`flex cursor-pointer gap-4 rounded-2xl border p-4 transition ${selectedAddress === address._id ? 'border-amber-400 bg-amber-50/60 ring-2 ring-amber-100' : 'border-slate-200 hover:border-slate-300'}`}>
                    <input
                      type="radio"
                      value={address._id}
                      {...register('shippingAddress', { required: true })}
                      className="mt-1 h-4 w-4 accent-amber-500"
                    />
                    <span className="flex-1">
                      <span className="block font-semibold text-slate-800">{address.houseNo}</span>
                      <span className="mt-1 block text-sm leading-6 text-slate-500">
                        {[address.street, address.city, address.state, address.country].filter(Boolean).join(', ')}
                      </span>
                    </span>
                    {selectedAddress === address._id && <span className="text-xs font-semibold text-amber-700">Selected</span>}
                  </label>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center">
              <p className="font-medium text-slate-800">No shipping address saved yet.</p>
              <p className="mt-1 text-sm text-slate-500">Add one to continue with your order.</p>
              <button type="button" onClick={() => navigate('/address')} className="mt-4 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-600">
                Add address
              </button>
            </div>
          )}
          {errors.shippingAddress && <p role="alert" className="mt-3 text-sm text-red-600">Please select a shipping address.</p>}
        </section>

        <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-36">
          <h2 className="text-lg font-semibold text-slate-900">Order summary</h2>
          <div className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between text-slate-500"><span>Items ({items.length})</span><span className="font-medium text-slate-800">₹{total}</span></div>
            <div className="flex justify-between text-slate-500"><span>Delivery</span><span className="font-medium text-emerald-700">Free</span></div>
          </div>
          <div className="my-5 border-t border-slate-100" />
          <div className="flex justify-between font-semibold text-slate-900"><span>Total</span><span>₹{total}</span></div>
          <button type="submit" disabled={!selectedAddress || addressesByUser?.length === 0 || orderLoading} className="mt-6 w-full rounded-full bg-amber-400 px-5 py-3.5 text-sm font-bold text-slate-900 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-50">
            {orderLoading ? 'Placing order…' : 'Place your order'}
          </button>
          <p className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400"><FiShield /> Your checkout is secure</p>
        </aside>
      </form>
    </main>
  )
}

export default CheckOutPage

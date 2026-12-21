import React from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { createAddress } from '../../features/address/addressSlice'
import { useForm } from 'react-hook-form'

const fields = [
  { name: 'houseNo', label: 'House / building number', placeholder: 'e.g. 12A' },
  { name: 'streetName', label: 'Street', placeholder: 'Street name' },
  { name: 'area', label: 'Area / locality', placeholder: 'Area or locality' },
  { name: 'state', label: 'State', placeholder: 'State' },
  { name: 'pin', label: 'PIN code', placeholder: '6-digit PIN code', type: 'text' }
]

function AddressPage() {
  const { handleSubmit, register, formState: { errors } } = useForm({
    defaultValues: { houseNo: '', streetName: '', area: '', state: '', pin: '' }
  })
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const onFormSubmit = (formData) => {
    dispatch(createAddress(formData)).then((result) => {
      if (createAddress.fulfilled.match(result)) navigate('/checkout')
    })
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">Delivery details</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Add a new address</h1>
        <p className="mt-2 text-sm text-slate-500">Where should we deliver your order?</p>
      </div>
      <form onSubmit={handleSubmit(onFormSubmit)} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map(({ name, label, placeholder, type = 'text' }) => (
            <div key={name} className={name === 'houseNo' || name === 'streetName' ? 'sm:col-span-1' : ''}>
              <label htmlFor={name} className="mb-2 block text-sm font-medium text-slate-700">{label}</label>
              <input
                id={name}
                type={type}
                {...register(name, {
                  required: `${label} is required`,
                  ...(name === 'pin' ? { pattern: { value: /^\d{6}$/, message: 'Enter a valid 6-digit PIN code' } } : {})
                })}
                placeholder={placeholder}
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-100 ${errors[name] ? 'border-red-300' : 'border-slate-200'}`}
              />
              {errors[name] && <p className="mt-1.5 text-xs text-red-600">{errors[name].message}</p>}
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button type="button" onClick={() => navigate(-1)} className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">
            Cancel
          </button>
          <button type="submit" className="rounded-full bg-slate-900 px-7 py-3 text-sm font-semibold text-white transition hover:bg-amber-600">
            Save address
          </button>
        </div>
      </form>
    </main>
  )
}

export default AddressPage

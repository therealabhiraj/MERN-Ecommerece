import React from 'react'
import { useForm } from 'react-hook-form'
import { userSignUp } from '../../features/user/userSlice'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, NavLink } from 'react-router-dom'
import { FiArrowRight, FiUserPlus } from 'react-icons/fi'

function SignUpForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: { name: '', email: '', password: '', role: 'buyer', mobileNo: '' }
  })
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isLoading, error } = useSelector(state => state.users)

  const onSubmit = async (formData) => {
    const resultAction = await dispatch(userSignUp(formData))
    if (userSignUp.fulfilled.match(resultAction)) {
      reset()
      navigate('/login')
    }
  }

  return (
    <main className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
      <section className="mx-auto w-full max-w-md">
        <div className="mb-8 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-800"><FiUserPlus className="text-xl" /></span>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-900">Create your account</h1>
          <p className="mt-2 text-sm text-slate-500">A few details and you’re ready to discover.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-7 grid grid-cols-2 rounded-full bg-slate-100 p-1">
            <NavLink to="/signup" className={({ isActive }) => `rounded-full px-4 py-2.5 text-center text-sm font-semibold transition ${isActive ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}>Create account</NavLink>
            <NavLink to="/login" className="rounded-full px-4 py-2.5 text-center text-sm font-semibold text-slate-500 transition hover:text-slate-900">Sign in</NavLink>
          </div>
          {error && <p role="alert" className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700">Full name</label>
              <input id="name" type="text" autoComplete="name" {...register('name', { required: 'Enter your name' })} placeholder="Your name" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-100" />
              {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">Email address</label>
              <input id="email" type="email" autoComplete="email" {...register('email', { required: 'Enter your email address' })} placeholder="you@example.com" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-100" />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
            </div>
            <div>
              <label htmlFor="mobileNo" className="mb-1.5 block text-sm font-medium text-slate-700">Mobile number</label>
              <input id="mobileNo" type="tel" autoComplete="tel" {...register('mobileNo', { required: 'Enter your mobile number' })} placeholder="+91 98765 43210" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-100" />
              {errors.mobileNo && <p className="mt-1 text-xs text-red-600">{errors.mobileNo.message}</p>}
            </div>
            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">Password</label>
              <input id="password" type="password" autoComplete="new-password" {...register('password', { required: 'Choose a password' })} placeholder="Choose a password" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-100" />
              {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>}
            </div>
            <fieldset>
              <legend className="mb-2 block text-sm font-medium text-slate-700">I’m joining as</legend>
              <div className="grid grid-cols-2 gap-3">
                {['buyer', 'seller'].map((role) => (
                  <label key={role} className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm capitalize text-slate-700 transition has-[:checked]:border-amber-400 has-[:checked]:bg-amber-50">
                    <input type="radio" value={role} {...register('role')} className="accent-amber-500" />
                    {role}
                  </label>
                ))}
              </div>
            </fieldset>
            <button type="submit" disabled={isLoading} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-amber-600 disabled:cursor-wait disabled:opacity-60">
              {isLoading ? 'Creating account…' : 'Create account'} <FiArrowRight />
            </button>
          </form>
          <p className="mt-5 text-center text-sm text-slate-500">
            Already have an account? <NavLink to="/login" className="font-semibold text-amber-700 hover:text-amber-800">Sign in</NavLink>
          </p>
        </div>
      </section>

      <section className="hidden overflow-hidden rounded-[2rem] bg-amber-400 p-10 text-slate-950 lg:flex lg:min-h-[550px] lg:flex-col lg:justify-between">
        <div>
          <span className="rounded-full border border-slate-950/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em]">Make yourself at home</span>
          <h2 className="mt-8 max-w-md text-5xl font-semibold leading-tight">Discover good things, your way.</h2>
          <p className="mt-5 max-w-sm leading-7 text-slate-800/80">From things you need to things you simply love—start finding them here.</p>
        </div>
        <p className="text-sm font-medium text-slate-800/70">A store full of possibilities.</p>
      </section>
    </main>
  )
}

export default SignUpForm

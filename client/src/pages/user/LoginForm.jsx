import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { userLogin } from '../../features/user/userSlice'
import { useNavigate, NavLink } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { FiArrowRight, FiLock } from 'react-icons/fi'

function LoginForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({ defaultValues: { email: '', password: '' } })
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isLoading, error } = useSelector(state => state.users)

  const onSubmit = async (formData) => {
    const resultAction = await dispatch(userLogin(formData))
    if (userLogin.fulfilled.match(resultAction)) {
      reset()
      navigate('/')
    }
  }

  return (
    <main className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
      <section className="hidden overflow-hidden rounded-[2rem] bg-slate-900 p-10 text-white lg:flex lg:min-h-[490px] lg:flex-col lg:justify-between">
        <div>
          <span className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Welcome back</span>
          <h1 className="mt-8 max-w-md text-5xl font-semibold leading-tight">A good find is always around the corner.</h1>
          <p className="mt-5 max-w-sm leading-7 text-slate-300">Sign in to pick up where you left off and keep the things you love close.</p>
        </div>
        <p className="text-sm text-slate-400">Your next favorite thing is waiting.</p>
      </section>

      <section className="mx-auto w-full max-w-md">
        <div className="mb-8 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-800"><FiLock className="text-xl" /></span>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-900">Sign in to eStore</h2>
          <p className="mt-2 text-sm text-slate-500">Welcome back. Let’s get you shopping.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-7 grid grid-cols-2 rounded-full bg-slate-100 p-1">
            <NavLink to="/signup" className="rounded-full px-4 py-2.5 text-center text-sm font-semibold text-slate-500 transition hover:text-slate-900">Create account</NavLink>
            <NavLink to="/login" className={({ isActive }) => `rounded-full px-4 py-2.5 text-center text-sm font-semibold transition ${isActive ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}>Sign in</NavLink>
          </div>
          {error && <p role="alert" className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">Email address</label>
              <input id="email" type="email" autoComplete="email" {...register('email', { required: 'Enter your email address' })} placeholder="you@example.com" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-100" />
              {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email.message}</p>}
            </div>
            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-700">Password</label>
              <input id="password" type="password" autoComplete="current-password" {...register('password', { required: 'Enter your password' })} placeholder="Enter your password" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-100" />
              {errors.password && <p className="mt-1.5 text-xs text-red-600">{errors.password.message}</p>}
            </div>
            <button type="submit" disabled={isLoading} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-amber-600 disabled:cursor-wait disabled:opacity-60">
              {isLoading ? 'Signing in…' : 'Sign in'} <FiArrowRight />
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500">
            New to eStore? <NavLink to="/signup" className="font-semibold text-amber-700 hover:text-amber-800">Create an account</NavLink>
          </p>
        </div>
      </section>
    </main>
  )
}

export default LoginForm

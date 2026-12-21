import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { fetchUserProfile, userLogout } from '../../features/user/userSlice'
import { FiArrowLeft, FiMail, FiPhone, FiUser } from 'react-icons/fi'

function ProfilePage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { user, isLoading, error } = useSelector(state => state.users)

  useEffect(() => {
    dispatch(fetchUserProfile())
  }, [dispatch])

  const handleUserLogout = async () => {
    const resultAction = await dispatch(userLogout())
    if (userLogout.fulfilled.match(resultAction)) navigate('/login')
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
      <button type="button" onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-amber-700">
        <FiArrowLeft /> Back
      </button>
      <section className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="h-36 bg-gradient-to-r from-slate-900 via-slate-800 to-amber-700 sm:h-48" />
        <div className="px-6 pb-8 sm:px-10">
          <div className="-mt-14 flex flex-wrap items-end justify-between gap-4 sm:-mt-16">
            <img
              src={user?.profileImage || 'https://img.magnific.com/premium-vector/man-avatar-profile-picture-vector-illustration_268834-538.jpg'}
              alt={user?.name || 'Profile'}
              className="h-28 w-28 rounded-full border-4 border-white bg-slate-100 object-cover shadow-md sm:h-32 sm:w-32"
            />
            <button type="button" onClick={handleUserLogout} disabled={isLoading} className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:opacity-50">
              {isLoading ? 'Please wait…' : 'Sign out'}
            </button>
          </div>
          <div className="mt-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">Your eStore account</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{user?.name || (isLoading ? 'Loading profile…' : 'Your profile')}</h1>
            <p className="mt-1 text-sm text-slate-500">Manage your personal details and account.</p>
          </div>
          {error && <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-amber-700 shadow-sm"><FiMail /></span>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Email address</p>
              <p className="mt-1 break-all font-medium text-slate-800">{user?.email || 'Not provided'}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-amber-700 shadow-sm"><FiPhone /></span>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Mobile number</p>
              <p className="mt-1 font-medium text-slate-800">{user?.mobileNo || 'Not provided'}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-5 sm:col-span-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-amber-700 shadow-sm"><FiUser /></span>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Account type</p>
              <p className="mt-1 font-medium capitalize text-slate-800">{user?.role || 'Customer'}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default ProfilePage

import React, { useEffect } from 'react'
import SearchBar from './SearchBar'
import Logo from './Logo'
import { HiShoppingCart } from 'react-icons/hi'
import { FaRegUserCircle } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { fetchUserProfile } from '../features/user/userSlice'
import { fetchAllProductFromCart } from '../features/cart/cartSlice'

function Header() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { user, isAuthenticated } = useSelector(state => state.users)
  const { cart } = useSelector(state => state.carts)
  const cartCount = cart?.items?.reduce((count, item) => count + (item.quantity || 0), 0) || 0

  useEffect(() => {
    dispatch(fetchUserProfile())
    dispatch(fetchAllProductFromCart())
  }, [dispatch])

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <nav className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" aria-label="eStore home" className="shrink-0">
            <Logo />
          </Link>
          <div className="hidden max-w-xl flex-1 md:block">
            <SearchBar />
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => navigate('/cart')}
              aria-label={`Shopping cart, ${cartCount} items`}
              className="relative flex h-11 w-11 items-center justify-center rounded-full text-slate-700 transition hover:bg-amber-50 hover:text-amber-700"
            >
              <HiShoppingCart className="text-2xl" />
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-500 px-1 text-xs font-bold text-white">
                {cartCount}
              </span>
            </button>
            {isAuthenticated && user ? (
              <button
                type="button"
                onClick={() => navigate('/userprofile')}
                aria-label="Open profile"
                className="flex items-center gap-2 rounded-full p-1 pr-3 transition hover:bg-slate-100"
              >
                <img
                  src={user.profileImage || 'https://img.magnific.com/premium-vector/man-avatar-profile-picture-vector-illustration_268834-538.jpg'}
                  alt=""
                  className="h-9 w-9 rounded-full object-cover ring-2 ring-amber-200"
                />
                <span className="hidden text-sm font-semibold text-slate-700 sm:inline">Account</span>
              </button>
            ) : (
              <NavLink
                to="/login"
                className="flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-600"
              >
                <FaRegUserCircle />
                <span>Sign in</span>
              </NavLink>
            )}
          </div>
        </div>
        <div className="flex items-center gap-4 md:hidden">
          <div className="min-w-0 flex-1">
            <SearchBar />
          </div>
        </div>
        <div className="flex items-center gap-6 overflow-x-auto border-t border-slate-100 pt-2 text-sm font-medium text-slate-600">
          <NavLink to="/" className={({ isActive }) => `whitespace-nowrap transition hover:text-amber-700 ${isActive ? 'text-amber-700' : ''}`}>Home</NavLink>
          <a href="/#featured" className="whitespace-nowrap transition hover:text-amber-700">Featured</a>
          <a href="/#collections" className="whitespace-nowrap transition hover:text-amber-700">Collections</a>
          <NavLink to="/cart" className="whitespace-nowrap transition hover:text-amber-700">Your cart</NavLink>
        </div>
      </nav>
    </header>
  )
}

export default Header

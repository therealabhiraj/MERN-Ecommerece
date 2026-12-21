import React from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="mt-auto bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <div className="inline-flex rounded-lg bg-white px-3 py-1"><Logo /></div>
          <p className="max-w-xs text-sm leading-6 text-slate-400">
            A thoughtful collection of everyday finds, delivered with a little more delight.
          </p>
        </div>
        <div>
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white">Discover</h2>
          <ul className="space-y-3 text-sm">
            <li><a href="/#featured" className="transition hover:text-amber-400">Featured products</a></li>
            <li><a href="/#collections" className="transition hover:text-amber-400">Collections</a></li>
            <li><Link to="/cart" className="transition hover:text-amber-400">Shopping cart</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white">Your account</h2>
          <ul className="space-y-3 text-sm">
            <li><Link to="/userprofile" className="transition hover:text-amber-400">My profile</Link></li>
            <li><Link to="/login" className="transition hover:text-amber-400">Sign in</Link></li>
            <li><Link to="/signup" className="transition hover:text-amber-400">Create an account</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white">Need a hand?</h2>
          <ul className="space-y-3 text-sm text-slate-400">
            <li><a href="mailto:support@estore.com" className="transition hover:text-amber-400">support@estore.com</a></li>
            <li><a href="tel:+919876543210" className="transition hover:text-amber-400">+91 98765 43210</a></li>
            <li>Monday–Saturday, 9 AM–6 PM IST</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {currentYear} eStore Private Limited. All rights reserved.</p>
          <p>Made for the joy of finding something just right.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

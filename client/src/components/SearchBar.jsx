import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { FaSearch } from 'react-icons/fa'
import { fetchSearchResults } from '../features/product/productSlice'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'

function SearchBar() {
  const { register, watch } = useForm({ defaultValues: { search: '' } })
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const searchValue = watch('search')
  const [suggestions, setSuggestions] = useState([])

  const handleProductPage = (productId) => {
    navigate(`/product/${productId}`)
    setSuggestions([])
  }

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (!searchValue.trim()) {
        setSuggestions([])
        return
      }

      const action = await dispatch(fetchSearchResults(`?search=${encodeURIComponent(searchValue)}`))
      setSuggestions(action.payload || [])
    }, 400)

    return () => clearTimeout(timer)
  }, [searchValue, dispatch])

  return (
    <div className="relative w-full">
      <form onSubmit={(event) => event.preventDefault()} role="search">
        <label className="flex h-11 w-full items-center overflow-hidden rounded-full border border-slate-200 bg-slate-50 transition focus-within:border-amber-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-amber-100">
          <span className="sr-only">Search products</span>
          <input
            type="search"
            {...register('search')}
            className="h-full min-w-0 flex-1 bg-transparent px-5 text-sm text-slate-800 outline-none placeholder:text-slate-400"
            placeholder="Search products..."
          />
          <button type="submit" aria-label="Search" className="mr-1 flex h-9 w-10 items-center justify-center rounded-full bg-amber-400 text-slate-900 transition hover:bg-amber-300">
            <FaSearch className="text-sm" />
          </button>
        </label>
      </form>
      {suggestions?.length > 0 && (
        <ul className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-40 max-h-80 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
          {suggestions.map((product) => (
            <li key={product._id}>
              <button
                type="button"
                onClick={() => handleProductPage(product._id)}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition hover:bg-amber-50"
              >
                <img src={product?.feature?.mainImage} alt="" className="h-10 w-10 rounded-lg bg-slate-100 object-contain p-1" />
                <span className="line-clamp-1 text-sm font-medium text-slate-700">{product?.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default SearchBar

import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { fetchAllProducts } from '../../features/product/productSlice'
import { FiArrowUpRight, FiShoppingBag } from 'react-icons/fi'

const collections = [
  { name: 'Style, made yours', image: '/fashion_banner.png', accent: 'Fashion' },
  { name: 'Make room for good design', image: '/furniture_banner.png', accent: 'Home & living' },
  { name: 'The little things that shine', image: '/jewellery_banner.png', accent: 'Jewellery' }
]

function Home() {
  const { isLoading, products = [] } = useSelector(state => state.products)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    dispatch(fetchAllProducts())
  }, [dispatch])

  return (
    <div className="pb-16">
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] bg-slate-900 sm:min-h-[440px]">
          <img src="/fashion_banner.png" alt="" className="absolute inset-0 h-full w-full object-cover opacity-65" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/45 to-transparent" />
          <div className="relative flex min-h-[360px] max-w-2xl flex-col items-start justify-center px-7 py-12 text-white sm:min-h-[440px] sm:px-14">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] backdrop-blur">
              <FiShoppingBag /> A better kind of find
            </span>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
              Your next favorite<br className="hidden sm:block" /> thing is here.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-white/80 sm:text-lg">
              Explore everyday essentials and little luxuries, all in one place.
            </p>
            <a href="#featured" className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-300">
              Explore the store <FiArrowUpRight />
            </a>
          </div>
          <div className="absolute bottom-6 right-7 hidden rounded-2xl border border-white/25 bg-white/10 px-5 py-4 text-white backdrop-blur-md md:block">
            <p className="text-xs uppercase tracking-widest text-white/70">A little more</p>
            <p className="mt-1 text-lg font-semibold">you, every day.</p>
          </div>
        </div>
      </section>

      <section id="collections" className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">Find your something</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Explore collections</h2>
          </div>
          <a href="#featured" className="hidden items-center gap-1 text-sm font-semibold text-slate-600 transition hover:text-amber-700 sm:flex">
            Shop all <FiArrowUpRight />
          </a>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {collections.map((collection) => (
            <a key={collection.name} href="#featured" className="group relative h-56 overflow-hidden rounded-3xl bg-slate-200 sm:h-64">
              <img src={collection.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white sm:p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-white/75">{collection.accent}</p>
                  <h3 className="mt-2 max-w-[16rem] text-xl font-semibold">{collection.name}</h3>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 transition group-hover:bg-amber-400">
                  <FiArrowUpRight />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="featured" className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">Picked for you</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Featured finds</h2>
          </div>
          <span className="hidden text-sm text-slate-500 sm:block">Good things, worth a closer look.</span>
        </div>
        {isLoading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {[...Array(4)].map((_, index) => <div key={index} className="h-72 animate-pulse rounded-3xl bg-slate-200" />)}
          </div>
        ) : products.length > 0 ? (
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <li key={product._id}>
                <button
                  type="button"
                  onClick={() => navigate(`/product/${product._id}`)}
                  className="group h-full w-full overflow-hidden rounded-3xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative flex h-48 items-center justify-center bg-slate-50 p-5 sm:h-60">
                    <img src={product?.feature?.mainImage} alt={product?.name || 'Product'} className="h-full w-full object-contain transition duration-300 group-hover:scale-105" />
                    {(product?.feature?.discountPercentage ?? product?.feature?.discountPrcentage) > 0 && (
                      <span className="absolute left-3 top-3 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-slate-900">
                        {product.feature.discountPercentage ?? product.feature.discountPrcentage}% off
                      </span>
                    )}
                  </div>
                  <div className="p-4 sm:p-5">
                    <h3 className="line-clamp-2 min-h-12 font-medium text-slate-800">{product?.name}</h3>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-lg font-bold text-slate-900">₹{product?.feature?.finalPrice}</span>
                      {product?.feature?.initialPrice && (
                        <span className="text-sm text-slate-400 line-through">₹{product.feature.initialPrice}</span>
                      )}
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-amber-700">
                      View details <FiArrowUpRight className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <p className="text-lg font-semibold text-slate-800">Something lovely is on its way.</p>
            <p className="mt-2 text-sm text-slate-500">There are no products to show right now. Please check back soon.</p>
          </div>
        )}
      </section>
    </div>
  )
}

export default Home

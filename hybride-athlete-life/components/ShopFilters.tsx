'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useEffect } from 'react'

export default function ShopFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [type, setType] = useState(searchParams.get('type') || '')
  const [goal, setGoal] = useState(searchParams.get('goal') || '')
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '')
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '')
  const [sort, setSort] = useState(searchParams.get('sort') || '')

  const applyFilters = () => {
    const params = new URLSearchParams()
    if (type) params.set('type', type)
    if (goal) params.set('goal', goal)
    if (minPrice) params.set('minPrice', minPrice)
    if (maxPrice) params.set('maxPrice', maxPrice)
    if (sort) params.set('sort', sort)
    
    router.push(`/shop?${params.toString()}`)
  }

  const clearFilters = () => {
    setType('')
    setGoal('')
    setMinPrice('')
    setMaxPrice('')
    setSort('')
    router.push('/shop')
  }

  useEffect(() => {
    applyFilters()
  }, [type, goal, minPrice, maxPrice, sort])

  return (
    <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-white">Filters</h3>
        <button
          onClick={clearFilters}
          className="text-neon text-sm hover:underline"
        >
          Clear All
        </button>
      </div>

      {/* Sort */}
      <div className="mb-6">
        <label className="block text-white font-semibold mb-2 text-sm">
          Sort By
        </label>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="w-full px-3 py-2 bg-black border border-gray-800 rounded text-white text-sm focus:outline-none focus:border-neon"
        >
          <option value="">Newest</option>
          <option value="popular">Most Popular</option>
          <option value="rating">Highest Rated</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {/* Type */}
      <div className="mb-6">
        <label className="block text-white font-semibold mb-2 text-sm">
          Product Type
        </label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full px-3 py-2 bg-black border border-gray-800 rounded text-white text-sm focus:outline-none focus:border-neon"
        >
          <option value="">All Types</option>
          <option value="course">Video Course</option>
          <option value="ebook">E-Book</option>
          <option value="meal-plan">Meal Plan</option>
          <option value="tool">Digital Tool</option>
        </select>
      </div>

      {/* Goal */}
      <div className="mb-6">
        <label className="block text-white font-semibold mb-2 text-sm">
          Training Goal
        </label>
        <select
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          className="w-full px-3 py-2 bg-black border border-gray-800 rounded text-white text-sm focus:outline-none focus:border-neon"
        >
          <option value="">All Goals</option>
          <option value="strength">Strength</option>
          <option value="endurance">Endurance</option>
          <option value="weight-loss">Weight Loss</option>
          <option value="recovery">Recovery</option>
          <option value="hybrid">Hybrid Training</option>
        </select>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <label className="block text-white font-semibold mb-2 text-sm">
          Price Range
        </label>
        <div className="flex items-center space-x-2">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full px-3 py-2 bg-black border border-gray-800 rounded text-white text-sm focus:outline-none focus:border-neon"
          />
          <span className="text-gray-500">-</span>
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full px-3 py-2 bg-black border border-gray-800 rounded text-white text-sm focus:outline-none focus:border-neon"
          />
        </div>
      </div>

      {/* Quick Price Filters */}
      <div className="space-y-2">
        <button
          onClick={() => {
            setMinPrice('0')
            setMaxPrice('30')
          }}
          className="w-full text-left px-3 py-2 text-gray-400 hover:text-neon hover:bg-black rounded text-sm transition"
        >
          Under $30
        </button>
        <button
          onClick={() => {
            setMinPrice('30')
            setMaxPrice('60')
          }}
          className="w-full text-left px-3 py-2 text-gray-400 hover:text-neon hover:bg-black rounded text-sm transition"
        >
          $30 - $60
        </button>
        <button
          onClick={() => {
            setMinPrice('60')
            setMaxPrice('')
          }}
          className="w-full text-left px-3 py-2 text-gray-400 hover:text-neon hover:bg-black rounded text-sm transition"
        >
          Over $60
        </button>
      </div>
    </div>
  )
}

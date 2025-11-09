import Image from 'next/image'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import ShopFilters from '@/components/ShopFilters'

export const metadata = {
  title: 'Shop Programs - Hybride Athlete Life',
  description: 'Browse our complete collection of training programs, courses, meal plans, and digital tools for hybrid athletes.',
}

interface SearchParams {
  type?: string
  goal?: string
  minPrice?: string
  maxPrice?: string
  sort?: string
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const { type, goal, minPrice, maxPrice, sort } = searchParams

  // Build filter conditions
  const where: any = { active: true }
  
  if (type) where.type = type
  if (goal) where.goal = goal
  if (minPrice || maxPrice) {
    where.price = {}
    if (minPrice) where.price.gte = parseFloat(minPrice)
    if (maxPrice) where.price.lte = parseFloat(maxPrice)
  }

  // Build sort order
  let orderBy: any = { createdAt: 'desc' }
  if (sort === 'price-asc') orderBy = { price: 'asc' }
  if (sort === 'price-desc') orderBy = { price: 'desc' }
  if (sort === 'popular') orderBy = { downloadCount: 'desc' }
  if (sort === 'rating') orderBy = { rating: 'desc' }

  const products = await prisma.product.findMany({
    where,
    orderBy,
  })

  return (
    <div className="bg-black min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Shop <span className="text-neon">Programs</span>
          </h1>
          <p className="text-xl text-gray-400">
            Find the perfect training program for your goals
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <ShopFilters />
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-400">
                {products.length} {products.length === 1 ? 'product' : 'products'} found
              </p>
            </div>

            {/* Products */}
            {products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    className="group bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-neon transition-all duration-300"
                  >
                    <div className="relative h-56">
                      <Image
                        src={product.thumbnail}
                        alt={product.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4 bg-neon text-black px-3 py-1 rounded-full text-sm font-bold">
                        ${product.price}
                      </div>
                      {product.featured && (
                        <div className="absolute top-4 left-4 bg-white text-black px-3 py-1 rounded-full text-xs font-bold">
                          FEATURED
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-neon text-sm font-semibold uppercase">
                          {product.type}
                        </span>
                        {product.duration && (
                          <span className="text-gray-500 text-xs">
                            {product.duration}
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-neon transition">
                        {product.title}
                      </h3>
                      <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                        {product.shortDescription}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <svg
                              key={i}
                              className={`w-4 h-4 ${
                                i < Math.floor(product.rating)
                                  ? 'text-neon'
                                  : 'text-gray-700'
                              }`}
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                          <span className="text-gray-400 text-sm ml-2">
                            ({product.reviewCount})
                          </span>
                        </div>
                        <button className="text-neon font-semibold text-sm hover:underline">
                          Preview →
                        </button>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <svg
                  className="w-16 h-16 text-gray-700 mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                  />
                </svg>
                <h3 className="text-xl font-bold text-white mb-2">No products found</h3>
                <p className="text-gray-400 mb-6">
                  Try adjusting your filters or browse all products
                </p>
                <Link href="/shop" className="btn-primary inline-block">
                  Clear Filters
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

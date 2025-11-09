import Image from 'next/image'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'

export default async function Home() {
  // Fetch featured products
  const featuredProducts = await prisma.product.findMany({
    where: { featured: true, active: true },
    take: 3,
  })

  return (
    <div className="bg-black">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hybride-hero-athlete.jpeg"
            alt="Hybrid athlete training"
            fill
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              Unleash Your <span className="text-neon">Hybrid Potential</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
              Science-backed training plans, video courses, and nutrition guides built for athletes who want strength + endurance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/shop" className="btn-primary text-center">
                Shop Courses
              </Link>
              <Link href="/free-mini-course" className="btn-secondary text-center">
                Start Free Mini-Course
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="animate-bounce">
            <svg className="w-6 h-6 text-neon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-gray-900 py-6 border-y border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex items-center justify-center space-x-3">
              <svg className="w-8 h-8 text-neon" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <div className="text-left">
                <div className="text-white font-bold">14-Day Money-Back</div>
                <div className="text-gray-400 text-sm">No questions asked</div>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <svg className="w-8 h-8 text-neon" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              <div className="text-left">
                <div className="text-white font-bold">Secure Payment</div>
                <div className="text-gray-400 text-sm">SSL encrypted</div>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <svg className="w-8 h-8 text-neon" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              <div className="text-left">
                <div className="text-white font-bold">Instant Delivery</div>
                <div className="text-gray-400 text-sm">Access immediately</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Featured <span className="text-neon">Programs</span>
            </h2>
            <p className="text-xl text-gray-400">
              Transform your training with our most popular courses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.length > 0 ? (
              featuredProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  className="group bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-neon transition-all duration-300"
                >
                  <div className="relative h-64">
                    <Image
                      src={product.thumbnail}
                      alt={product.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4 bg-neon text-black px-3 py-1 rounded-full text-sm font-bold">
                      ${product.price}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="text-neon text-sm font-semibold mb-2 uppercase">
                      {product.type}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon transition">
                      {product.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4">
                      {product.shortDescription}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className="w-4 h-4 text-neon"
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
                      <span className="text-neon font-semibold">View →</span>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="col-span-3 text-center text-gray-400 py-12">
                <p>Featured products coming soon!</p>
                <Link href="/shop" className="btn-primary inline-block mt-4">
                  Browse All Products
                </Link>
              </div>
            )}
          </div>

          <div className="text-center mt-12">
            <Link href="/shop" className="btn-primary inline-block">
              View All Programs
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Why <span className="text-neon">Hybrid Training?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-neon rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Build Real Strength</h3>
              <p className="text-gray-400">
                Develop functional strength that translates to real-world performance and athletic dominance.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-neon rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Endless Endurance</h3>
              <p className="text-gray-400">
                Build cardiovascular capacity without sacrificing muscle mass or strength gains.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-neon rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Science-Backed Plans</h3>
              <p className="text-gray-400">
                Every program is built on proven training principles and real-world results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Ready to <span className="text-neon">Transform</span> Your Training?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Join thousands of hybrid athletes who train smart and train hard.
          </p>
          <Link href="/shop" className="btn-primary inline-block text-lg">
            Get Started Today
          </Link>
          <p className="text-gray-500 text-sm mt-4">
            14-day money-back guarantee • Instant access • No questions asked
          </p>
        </div>
      </section>
    </div>
  )
}

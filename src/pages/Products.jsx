import React from 'react'
import FeaturedProducts from '../components/FeaturedProducts'
import { Package, Search } from 'lucide-react'

const Products = () => {
  const categories = [
    'All Products',
    'Bubble Wrap',
    'Boxes',
    'Labels',
    'Tapes',
    'Protective Materials',
    'Shipping Supplies'
  ]

  return (
    <div className="min-h-screen bg-dark-200 pt-24">
      {/* Page Header */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1920&h=600&fit=crop" 
            alt="Products"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-dark-200/90 to-dark-200"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-600 rounded-2xl mb-6">
            <Package className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Our Products
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover our complete range of premium packaging solutions
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-dark-100 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-12 pr-4 py-3 bg-dark-50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map((category, index) => (
                <button
                  key={index}
                  className={`px-6 py-2 rounded-lg font-medium transition-all ${
                    index === 0
                      ? 'bg-primary-600 text-white'
                      : 'bg-dark-50 text-gray-300 hover:bg-gray-800 border border-gray-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <FeaturedProducts />
      </section>
    </div>
  )
}

export default Products

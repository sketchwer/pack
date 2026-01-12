import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Play } from 'lucide-react'

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-start justify-center overflow-hidden pt-24 bg-white">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50 text-teal-700 rounded-full text-sm font-semibold">
              Expert Supply Chain Packaging Solutions
            </div>

            {/* Main Headline - 3 lines properly */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-gray-900">
              <span className="block">Solutions for</span>
              <span className="block text-teal-600">FNV & FMCG</span>
              <span className="block text-gray-900">Warehouses</span>
            </h1>

            {/* Description */}
            <p className="text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Over 10 years of supply chain operation expertise. Premium packaging materials and warehouse assets 
              that enhance operational efficiencies for Fruits, Vegetables & Non-food (FNV) and FMCG sectors.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
              <Link
                to="/products"
                className="inline-flex items-center justify-center px-8 py-4 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 transition-colors shadow-md"
              >
                Explore Products
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              
              <button className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-50 transition-colors border-2 border-gray-200 shadow-sm">
                <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center mr-3">
                  <Play className="w-5 h-5 text-white ml-0.5" />
                </div>
                Watch Demo
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div>
                <div className="text-3xl font-bold text-teal-600 mb-1">500+</div>
                <div className="text-xs text-gray-600 font-medium">Products</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-teal-600 mb-1">1000+</div>
                <div className="text-xs text-gray-600 font-medium">Clients</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-teal-600 mb-1">50+</div>
                <div className="text-xs text-gray-600 font-medium">Cities</div>
              </div>
            </div>
          </div>

          {/* Right Content - Product Image - Upar */}
          <div className="relative hidden lg:block pt-8">
            <div className="relative">
              <img 
                src="/images/bottle.png" 
                alt="Premium Packaging"
                className="w-full max-w-md mx-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

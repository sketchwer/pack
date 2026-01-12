import React, { useEffect, useRef } from 'react'
import { Star } from 'lucide-react'

const TopProducts = () => {
  const topProductsRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active')
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = topProductsRef.current?.querySelectorAll('.reveal')
    elements?.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section className="section-padding bg-gray-50">
      <div ref={topProductsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Top Product Section */}
          <div className="text-center mb-16 reveal">
            <div className="flex items-center justify-center gap-4 mb-6">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Top Product</h2>
              <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center">
                <Star className="w-6 h-6 text-white fill-white" />
              </div>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              High-quality packaging materials and supplies for all your shipping and storage needs.
            </p>
          </div>
          
          {/* Product Images */}
          <div className="flex gap-8 items-center justify-center reveal" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=300&h=400&fit=crop" 
                alt="Product"
                className="w-56 h-72 object-cover rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-3 -right-3 bg-red-500 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg">
                50% OFF
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=300&h=400&fit=crop" 
                alt="Product"
                className="w-56 h-72 object-cover rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-3 -right-3 bg-red-500 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg">
                50% OFF
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TopProducts

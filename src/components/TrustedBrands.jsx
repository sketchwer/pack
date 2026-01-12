import React, { useEffect, useRef, useState } from 'react'

const TrustedBrands = () => {
  const brandsRef = useRef(null)
  const [loadedLogos, setLoadedLogos] = useState({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('active')
            }, index * 50)
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = brandsRef.current?.querySelectorAll('.reveal')
    elements?.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const brands = [
    { 
      name: 'Zomato', 
      domain: 'zomato.com',
      logo: '/zomato.png',
      fallback: 'https://cdn.simpleicons.org/zomato/FF6347'
    },
    { 
      name: 'Swiggy', 
      domain: 'swiggy.com',
      logo: 'swiggy.pmg',
      fallback: 'https://cdn.simpleicons.org/swiggy/FC8019'
    },
    { 
      name: 'Zepto', 
      domain: 'zepto.com',
      logo: 'zepto.png',
      fallback: 'https://cdn.simpleicons.org/zepto/000000'
    },
    { 
      name: 'Urban Farm', 
      domain: 'urbanfarm.com',
      logo: 'urban.jpeg',
      fallback: null
    },
    { 
      name: 'Blinkit', 
      domain: 'blinkit.com',
      logo: 'blinkit.png',
      fallback: 'https://cdn.simpleicons.org/blinkit/00A5E0'
    },
    { 
      name: 'Meesho', 
      domain: 'meesho.com',
      logo: 'meesho.jpeg',
      fallback: 'https://cdn.simpleicons.org/meesho/FF6B6B'
    },
  ]

  const getLogoUrl = (brand) => {
    return brand.logo
  }

  const handleImageError = (brand, e) => {
    if (brand.fallback && e.target.src !== brand.fallback) {
      e.target.src = brand.fallback
      return
    }
    // If all logos fail, show brand name
    e.target.style.display = 'none'
    const parent = e.target.parentElement
    if (parent) {
      parent.innerHTML = `<span class="text-lg font-bold text-teal-600">${brand.name}</span>`
    }
  }

  return (
    <section className="section-padding bg-white border-t border-gray-100">
      <div ref={brandsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Trusted by Leading Brands
          </h2>
          <p className="text-lg text-gray-600">
            Companies that choose us to deliver excellence
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="reveal"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-xl border border-gray-200 hover:border-teal-200 hover:bg-white transition-all h-full">
                <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center border border-gray-200 overflow-hidden mb-3">
                  <img 
                    src={getLogoUrl(brand)}
                    alt={brand.name}
                    className="w-full h-full object-contain p-3"
                    onError={(e) => handleImageError(brand, e)}
                    onLoad={() => setLoadedLogos(prev => ({ ...prev, [brand.name]: true }))}
                    loading="lazy"
                  />
                </div>
                <div className="text-sm font-semibold text-gray-700 text-center">
                  {brand.name}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustedBrands

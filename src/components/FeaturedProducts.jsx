import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Star, ShoppingCart, Eye, ArrowRight, Check } from 'lucide-react'

const FeaturedProducts = () => {
  const productsRef = useRef(null)
  const navigate = useNavigate()
  const [addedToCart, setAddedToCart] = useState({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('active')
            }, index * 100)
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = productsRef.current?.querySelectorAll('.reveal')
    elements?.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const handleAddToCart = (product) => {
    // Get existing cart from localStorage
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]')
    
    // Check if product already in cart
    const existingItem = existingCart.find(item => item.id === product.id)
    
    if (existingItem) {
      // Update quantity
      existingItem.quantity += 1
    } else {
      // Add new item
      existingCart.push({
        id: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity: 1
      })
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(existingCart))
    
    // Show success message
    setAddedToCart(prev => ({ ...prev, [product.id]: true }))
    
    // Update cart count in header (trigger custom event)
    window.dispatchEvent(new Event('cartUpdated'))
    
    setTimeout(() => {
      setAddedToCart(prev => ({ ...prev, [product.id]: false }))
    }, 2000)
  }

  const products = [
    {
      id: 1,
      name: 'Barcode Labels',
      category: 'Packaging Materials',
      description: 'Accurate inventory tracking and scanning',
      price: 'Contact Us',
      rating: 5,
      image: '/products/barcode.png',
      badge: 'Essential',
    },
    {
      id: 2,
      name: 'Corrugated Boxes',
      category: 'Packaging Materials',
      description: 'Durable and protective shipping/storing containers',
      price: 'Contact Us',
      rating: 5,
      image: '/products/boxes.jpeg',
      badge: 'Best Seller',
    },
    {
      id: 3,
      name: 'LDPE Bags',
      category: 'Packaging Materials',
      description: 'Flexible polyethylene bags for varied packaging needs',
      price: 'Contact Us',
      rating: 5,
      image: '/products/ldpe.png',
      badge: 'Popular',
    },
    {
      id: 4,
      name: 'Softnet',
      category: 'Packaging Materials',
      description: 'Soft, breathable netting for fruit and vegetable packaging to prevent damage',
      price: 'Contact Us',
      rating: 5,
      image: '/products/soft.jpeg',
      badge: 'FNV Special',
    },
    {
      id: 5,
      name: 'Hardnet',
      category: 'Packaging Materials',
      description: 'Strong mesh for heavier items or bulk packaging needs',
      price: 'Contact Us',
      rating: 5,
      image: '/products/hard.jpeg',
      badge: 'Heavy Duty',
    },
    {
      id: 6,
      name: 'Cling Film',
      category: 'Packaging Materials',
      description: 'Stretch film for securing pallets and goods during transit. Food grade stretch film for fruits and vegetables',
      price: 'Contact Us',
      rating: 5,
      image: '/products/cling.png',
      badge: 'Food Grade',
    },
  ]

  return (
    <section id="products" className="section-padding bg-white">
      <div ref={productsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Featured Products
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover our most popular packaging solutions chosen by businesses across India
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="reveal"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div 
                onClick={() => navigate(`/product/${product.id}`)}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-teal-200 hover:shadow-xl transition-all h-full cursor-pointer"
              >
                {/* Product Image */}
                <div className="relative h-64 bg-gray-50 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Badge */}
                  {product.badge && (
                    <div className="absolute top-4 left-4 px-3 py-1.5 bg-teal-600 text-white text-xs font-semibold rounded-full">
                      {product.badge}
                    </div>
                  )}
                  
                  {/* Action Buttons */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button 
                      onClick={() => navigate(`/product/${product.id}`)}
                      className="p-2.5 bg-white rounded-full shadow-lg hover:bg-teal-600 hover:text-white transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation()
                        handleAddToCart(product)
                      }}
                      className="p-2.5 bg-white rounded-full shadow-lg hover:bg-teal-600 hover:text-white transition-colors"
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <div className="text-sm font-semibold text-teal-600 mb-2 uppercase tracking-wide">
                    {product.category}
                  </div>
                  
                  <h3 
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="text-xl font-bold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors leading-tight cursor-pointer"
                  >
                    {product.name}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">
                      ({product.rating})
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-2xl font-bold text-teal-600">
                      {product.price}
                    </span>
                  </div>

                  {/* Add to Cart Button */}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation()
                      handleAddToCart(product)
                    }}
                    className={`w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                      addedToCart[product.id]
                        ? 'bg-green-600 text-white'
                        : 'bg-teal-600 text-white hover:bg-teal-700'
                    }`}
                  >
                    {addedToCart[product.id] ? (
                      <>
                        <Check className="w-5 h-5" />
                        Added!
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-5 h-5" />
                        Add to Cart
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16 reveal">
          <a
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-teal-600 border-2 border-teal-600 rounded-lg font-semibold hover:bg-teal-50 transition-colors"
          >
            View All Products
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default FeaturedProducts

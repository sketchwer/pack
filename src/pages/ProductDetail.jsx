import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Star, ShoppingCart, ArrowLeft, Plus, Minus, Check } from 'lucide-react'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)

  // Product data - in real app, this would come from API
  const products = {
    1: {
      id: 1,
      name: 'Barcode Labels',
      category: 'Packaging Materials',
      description: 'Accurate inventory tracking and scanning',
      fullDescription: 'High-quality barcode labels designed for accurate inventory tracking and scanning. Perfect for warehouses, retail stores, and logistics operations. These labels are durable, weather-resistant, and compatible with all standard barcode scanners.',
      price: 'Contact Us',
      rating: 5,
      image: '/products/barcode.png',
      badge: 'Essential',
      features: [
        'Weather resistant',
        'Compatible with all scanners',
        'Durable adhesive',
        'Multiple sizes available'
      ]
    },
    2: {
      id: 2,
      name: 'Corrugated Boxes',
      category: 'Packaging Materials',
      description: 'Durable and protective shipping/storing containers',
      fullDescription: 'Strong and durable corrugated boxes perfect for shipping and storage. Made from high-quality materials to protect your products during transit. Available in various sizes to meet your specific needs.',
      price: 'Contact Us',
      rating: 5,
      image: '/products/boxes.jpeg',
      badge: 'Best Seller',
      features: [
        'Multiple sizes available',
        'Eco-friendly material',
        'High strength',
        'Custom printing available'
      ]
    },
    3: {
      id: 3,
      name: 'LDPE Bags',
      category: 'Packaging Materials',
      description: 'Flexible polyethylene bags for varied packaging needs',
      fullDescription: 'Flexible LDPE bags suitable for various packaging applications. Food-grade options available. Perfect for retail, food packaging, and industrial use.',
      price: 'Contact Us',
      rating: 5,
      image: '/products/ldpe.png',
      badge: 'Popular',
      features: [
        'Food grade available',
        'Multiple thickness options',
        'Custom sizes',
        'Clear visibility'
      ]
    },
    4: {
      id: 4,
      name: 'Softnet',
      category: 'Packaging Materials',
      description: 'Soft, breathable netting for fruit and vegetable packaging to prevent damage',
      fullDescription: 'Soft, breathable netting specifically designed for fruit and vegetable packaging. Prevents damage while allowing proper ventilation. Available in various colors and sizes.',
      price: 'Contact Us',
      rating: 5,
      image: '/products/soft.jpeg',
      badge: 'FNV Special',
      features: [
        'Breathable material',
        'Prevents damage',
        'Multiple colors',
        'Food safe'
      ]
    },
    5: {
      id: 5,
      name: 'Hardnet',
      category: 'Packaging Materials',
      description: 'Strong mesh for heavier items or bulk packaging needs',
      fullDescription: 'Strong and durable mesh netting for heavier items and bulk packaging. Ideal for industrial applications and heavy-duty packaging requirements.',
      price: 'Contact Us',
      rating: 5,
      image: '/products/hard.jpeg',
      badge: 'Heavy Duty',
      features: [
        'Heavy duty strength',
        'Bulk packaging',
        'Industrial grade',
        'Long lasting'
      ]
    },
    6: {
      id: 6,
      name: 'Cling Film',
      category: 'Packaging Materials',
      description: 'Stretch film for securing pallets and goods during transit. Food grade stretch film for fruits and vegetables',
      fullDescription: 'High-quality cling film for securing pallets and goods during transit. Food-grade options available for fruits and vegetables. Excellent stretch and cling properties.',
      price: 'Contact Us',
      rating: 5,
      image: '/products/cling.png',
      badge: 'Food Grade',
      features: [
        'Food grade available',
        'Excellent stretch',
        'Strong cling',
        'Multiple widths'
      ]
    },
  }

  const product = products[id]

  if (!product) {
    return (
      <div className="min-h-screen bg-white pt-24 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h2>
          <button
            onClick={() => navigate('/products')}
            className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
          >
            Back to Products
          </button>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    // Get existing cart from localStorage
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]')
    
    // Check if product already in cart
    const existingItem = existingCart.find(item => item.id === product.id)
    
    if (existingItem) {
      // Update quantity
      existingItem.quantity += quantity
    } else {
      // Add new item
      existingCart.push({
        id: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity: quantity
      })
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(existingCart))
    setAddedToCart(true)
    
    // Update cart count in header (trigger custom event)
    window.dispatchEvent(new Event('cartUpdated'))
    
    setTimeout(() => setAddedToCart(false), 2000)
  }

  return (
    <div className="min-h-screen bg-white pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-teal-600 mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="relative">
            <div className="relative bg-gray-50 rounded-2xl overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <div className="absolute top-6 left-6 px-4 py-2 bg-teal-600 text-white text-sm font-semibold rounded-full">
                  {product.badge}
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="text-sm font-semibold text-teal-600 mb-2 uppercase tracking-wide">
                {product.category}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>
              
              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-600">
                  ({product.rating})
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="text-3xl font-bold text-teal-600">
              {product.price}
            </div>

            {/* Description */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-700 leading-relaxed">
                {product.fullDescription}
              </p>
            </div>

            {/* Features */}
            {product.features && (
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Key Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-gray-700">
                      <Check className="w-5 h-5 text-teal-600" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Quantity Selector */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Quantity
              </label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="text-xl font-semibold text-gray-900 w-12 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className={`w-full py-4 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                addedToCart
                  ? 'bg-green-600 text-white'
                  : 'bg-teal-600 text-white hover:bg-teal-700'
              }`}
            >
              {addedToCart ? (
                <>
                  <Check className="w-5 h-5" />
                  Added to Cart!
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </>
              )}
            </button>

            {/* Get Quote Button */}
            <button
              onClick={() => navigate('/contact')}
              className="w-full py-4 bg-white text-teal-600 border-2 border-teal-600 rounded-lg font-semibold hover:bg-teal-50 transition-colors"
            >
              Get Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail

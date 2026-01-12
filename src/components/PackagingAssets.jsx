import React, { useEffect, useRef } from 'react'
import { Table, Scale, Package, Truck, Shield, Settings, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const PackagingAssets = () => {
  const assetsRef = useRef(null)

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

    const elements = assetsRef.current?.querySelectorAll('.reveal')
    elements?.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const assets = [
    {
      icon: Table,
      title: 'Tables',
      description: 'Ergonomic tables to aid sorting and packaging tasks',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&q=80',
    },
    {
      icon: Scale,
      title: 'Weighing Scales',
      description: 'Precision scales for accurate weight measurement',
      image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?w=600&h=400&fit=crop&q=80',
    },
    {
      icon: Package,
      title: 'Pallets',
      description: 'Standard platforms for the safe storage and movement of goods',
      image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=600&h=400&fit=crop&q=80',
    },
    {
      icon: Package,
      title: 'Crates',
      description: 'Various crate types for organized and secure product storage',
      image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?w=600&h=400&fit=crop&q=80',
    },
    {
      icon: Truck,
      title: 'Hand & Machine Pallet Trucks',
      description: 'Equipment for efficient pallet transportation',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&q=80',
    },
    {
      icon: Shield,
      title: 'Barriers',
      description: 'Safety and organizational barriers within warehouse premises',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&h=400&fit=crop&q=80',
    },
    {
      icon: Settings,
      title: 'Automation Packing Machines',
      description: 'Advanced machines enhancing packing speed and uniformity',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&q=80',
    },
  ]

  return (
    <section ref={assetsRef} className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Packaging Assets
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Essential warehouse equipment that streamlines packing, sorting, and logistics processes
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {assets.map((asset, index) => {
            const Icon = asset.icon
            return (
              <div
                key={index}
                className="reveal"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-teal-200 hover:shadow-xl transition-all h-full">
                  {/* Asset Image */}
                  <div className="relative h-48 bg-gray-50 overflow-hidden">
                    <img 
                      src={asset.image} 
                      alt={asset.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    <div className="absolute top-4 left-4">
                      <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Asset Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors">
                      {asset.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {asset.description}
                    </p>
                    <button className="text-teal-600 font-semibold hover:text-teal-700 transition-colors flex items-center gap-2">
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-16 reveal">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-teal-600 text-white border-2 border-teal-600 rounded-lg font-semibold hover:bg-teal-700 transition-colors shadow-md"
          >
            Contact Us for Assets
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default PackagingAssets

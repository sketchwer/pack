import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Award, Shield, Package, Users } from 'lucide-react'

const Features = () => {
  const featuresRef = useRef(null)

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

    const elements = featuresRef.current?.querySelectorAll('.reveal')
    elements?.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const features = [
    {
      icon: Award,
      title: 'Decades of Experience',
      description: 'Over 10 years of combined industry experience and commitment to quality in supply chain operations.',
    },
    {
      icon: Package,
      title: 'Comprehensive Product Range',
      description: 'Tailored for warehouse efficiency - from packaging materials to essential warehouse assets.',
    },
    {
      icon: Users,
      title: 'Strong Client Relationships',
      description: 'Trusted by top clients like Zomato, Swiggy, Zepto, and Urban Farm ensuring consistent service and support.',
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'Premium packaging materials and warehouse assets that enhance operational efficiencies.',
    },
  ]

  return (
    <section className="section-padding bg-white">
      <div ref={featuresRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Why Choose NeuPack?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Decades of combined industry experience and commitment to quality
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="reveal"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-teal-200 hover:shadow-lg transition-all h-full">
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="inline-flex p-4 bg-teal-50 rounded-xl">
                      <Icon className="w-8 h-8 text-teal-600" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Features

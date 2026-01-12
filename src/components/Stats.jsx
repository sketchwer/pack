import React, { useEffect, useRef, useState } from 'react'
import { Globe, MapPin, Warehouse } from 'lucide-react'

const Stats = () => {
  const [counts, setCounts] = useState({ countries: 0, cities: 0, warehouses: 0 })
  const statsRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const animateCount = (target, key, duration = 2000) => {
              let start = 0
              const increment = target / (duration / 16)
              const timer = setInterval(() => {
                start += increment
                if (start >= target) {
                  setCounts(prev => ({ ...prev, [key]: target }))
                  clearInterval(timer)
                } else {
                  setCounts(prev => ({ ...prev, [key]: Math.floor(start) }))
                }
              }, 16)
            }

            animateCount(1, 'countries')
            animateCount(50, 'cities')
            animateCount(25, 'warehouses')
          }
        })
      },
      { threshold: 0.5 }
    )

    if (statsRef.current) {
      observer.observe(statsRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const stats = [
    {
      icon: Globe,
      value: counts.countries,
      suffix: '+',
      label: 'Countries',
    },
    {
      icon: MapPin,
      value: counts.cities,
      suffix: '+',
      label: 'Cities',
    },
    {
      icon: Warehouse,
      value: counts.warehouses,
      suffix: '+',
      label: 'Warehouses',
    },
  ]

  return (
    <section className="section-padding bg-gray-50">
      <div ref={statsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className="text-center"
              >
                <div className="bg-white rounded-2xl p-6 border border-gray-200">
                  {/* Icon */}
                  <div className="inline-flex p-3 bg-teal-50 rounded-xl mb-4">
                    <Icon className="w-6 h-6 text-teal-600" />
                  </div>

                  {/* Count */}
                  <div className="mb-2">
                    <span className="text-4xl font-bold text-teal-600">
                      {stat.value}
                    </span>
                    <span className="text-3xl font-bold text-teal-600">{stat.suffix}</span>
                  </div>

                  {/* Label */}
                  <div className="text-sm font-semibold text-gray-900">{stat.label}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Stats

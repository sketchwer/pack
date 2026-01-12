import React, { useEffect, useRef } from 'react'
import { Eye, Target, Globe, BarChart } from 'lucide-react'

const VisionMission = () => {
  const visionRef = useRef(null)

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

    const elements = visionRef.current?.querySelectorAll('.reveal')
    elements?.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section className="section-padding bg-slate-900">
      <div ref={visionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Vision and Mission Boxes */}
          <div className="space-y-6 reveal">
            {/* Our Vision Box */}
            <div className="bg-slate-800 rounded-2xl p-10 text-white border border-slate-700">
              <div className="w-20 h-20 bg-teal-600/20 rounded-xl flex items-center justify-center mb-6 border border-teal-600/30">
                <Eye className="w-10 h-10 text-teal-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-300 leading-relaxed">
                To become India's leading packaging solutions provider, delivering excellence and innovation in every package.
              </p>
            </div>

            {/* Our Mission Box */}
            <div className="bg-teal-600 rounded-2xl p-10 text-white">
              <div className="w-20 h-20 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-teal-50 leading-relaxed">
                To provide premium packaging materials and warehouse assets that enhance operational efficiencies.
              </p>
            </div>
          </div>

          {/* Right Side - Main Content */}
          <div className="reveal" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Excellence In Printing And Packaging
            </h2>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed">
              High-quality packaging materials and supplies for all your shipping and storage needs. 
              We maintain strict quality control standards at every stage of production.
            </p>

            {/* Dots Indicator */}
            <div className="flex gap-3 mb-12">
              <div className="w-3 h-3 bg-teal-400 rounded-full"></div>
              <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
              <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
            </div>

            {/* Partners Section */}
            <div>
              <p className="text-white font-semibold mb-6 text-lg">Our Partners:</p>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-3 bg-white/10 rounded-xl px-5 py-3 text-white border border-white/10">
                  <Globe className="w-5 h-5 text-teal-400" />
                  <span className="font-semibold">logo ipsum</span>
                </div>
                <div className="flex items-center gap-3 bg-white/10 rounded-xl px-5 py-3 text-white border border-white/10">
                  <Target className="w-5 h-5 text-teal-400" />
                  <span className="font-semibold">logoipsum.com</span>
                </div>
                <div className="flex items-center gap-3 bg-white/10 rounded-xl px-5 py-3 text-white border border-white/10">
                  <BarChart className="w-5 h-5 text-teal-400" />
                  <span className="font-semibold">LOGOIPSUM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default VisionMission

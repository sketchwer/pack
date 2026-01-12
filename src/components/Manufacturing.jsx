import React from 'react'
import { Factory, Award, CheckCircle, ArrowRight } from 'lucide-react'

const Manufacturing = () => {
  const certifications = [
    'ISO 9001:2015',
    'FSSAI Certified',
    'GST Registered',
    'BIS Certified',
  ]

  const features = [
    'State-of-the-art manufacturing facility',
    'Latest technology and equipment',
    'Strict quality control standards',
    'Eco-friendly production processes',
  ]

  return (
    <section id="about" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-block px-4 py-2 bg-teal-100 text-teal-700 rounded-full text-sm font-semibold mb-6">
              Manufacturing Excellence
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              State-of-the-Art Manufacturing
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our modern manufacturing facility is equipped with the latest technology to produce 
              high-quality packaging solutions. We maintain strict quality control standards at 
              every stage of production.
            </p>

            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-teal-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-lg">{feature}</span>
                </div>
              ))}
            </div>

            <a
              href="/contact"
              className="inline-flex items-center px-6 py-3 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 transition-colors shadow-md"
            >
              Learn More About Our Process
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
          </div>

          {/* Right Content */}
          <div className="relative">
            <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative h-80">
                <img 
                  src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop" 
                  alt="Modern Manufacturing Facility"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-700/70 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <Factory className="w-12 h-12 mb-4" />
                    <h3 className="text-2xl font-bold mb-2">Modern Facility</h3>
                    <p className="text-primary-100">
                      Equipped with cutting-edge technology
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="mt-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Award className="w-6 h-6 text-teal-600 mr-2" />
                We Are Certified Under
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="bg-white p-4 rounded-lg border border-gray-200 text-center hover:border-teal-600 transition-colors shadow-sm"
                  >
                    <div className="text-sm font-semibold text-gray-700">{cert}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Manufacturing

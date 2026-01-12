import React from 'react'
import Manufacturing from '../components/Manufacturing'
import Stats from '../components/Stats'
import Testimonials from '../components/Testimonials'
import { Award, Target, Users, Heart } from 'lucide-react'

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To provide world-class packaging solutions that protect, preserve, and present products with excellence.',
    },
    {
      icon: Award,
      title: 'Quality First',
      description: 'We maintain the highest standards in every product we manufacture and every service we deliver.',
    },
    {
      icon: Users,
      title: 'Customer Focus',
      description: 'Your success is our success. We build lasting partnerships through exceptional service.',
    },
    {
      icon: Heart,
      title: 'Sustainability',
      description: 'Committed to eco-friendly practices and sustainable packaging solutions for a better future.',
    },
  ]

  return (
    <div className="min-h-screen bg-dark-200 pt-24">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1920&h=600&fit=crop" 
            alt="About Us"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-dark-200/90 to-dark-200"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            About NeuPack Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Leading the packaging industry with innovation, quality, and commitment to excellence
          </p>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Company Introduction</h2>
              <div className="space-y-6 text-gray-700 leading-relaxed">
                <div className="space-y-2">
                  <p className="text-lg font-semibold text-gray-900">1.</p>
                  <p className="text-base">
                    NeuPack Services Private Limited offers over 10 years of supply chain operation expertise.
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-lg font-semibold text-gray-900">2.</p>
                  <p className="text-base">
                    Our core team has worked with prominent clients such as Zomato, Swiggy, Zepto, Urban Farm.
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-lg font-semibold text-gray-900">3.</p>
                  <p className="text-base">
                    Our mission is to provide premium packaging materials and warehouse assets that enhance operational efficiencies.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop" 
                alt="Our Team"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Industry Expertise */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Industry Expertise</h2>
            <div className="max-w-3xl mx-auto space-y-4 text-gray-700 leading-relaxed text-lg">
              <p>
                • Specializing in packaging solutions for Fruits, Vegetables & Non-food (FNV) and FMCG warehouse sectors.
              </p>
              <p>
                • Trusted by leading brands for reliable, quality packaging and supply chain support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">What drives us every day</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-teal-600 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="inline-flex p-4 bg-teal-600 rounded-xl mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <Manufacturing />
      <Stats />
      <Testimonials />
    </div>
  )
}

export default About

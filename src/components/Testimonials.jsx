import React, { useEffect, useRef } from 'react'
import { Star, Quote } from 'lucide-react'

const Testimonials = () => {
  const testimonialsRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('active')
            }, index * 150)
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = testimonialsRef.current?.querySelectorAll('.reveal')
    elements?.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const testimonials = [
    {
      name: 'Mensa',
      company: 'Mensa',
      content: 'The team at NeuPack Services understood our unique requirements and provided tailored solutions that exceeded expectations. Their customer-centric approach sets them apart in the industry.',
      rating: 5,
    },
    {
      name: 'Dentalkart',
      company: 'Dentalkart',
      content: 'NeuPack Services has been a game-changer for our business. Their timely delivery and exceptional product quality have streamlined our operations. A partner we can always rely on!',
      rating: 5,
    },
    {
      name: 'Meesho',
      company: 'Meesho',
      content: 'NeuPack Services\' innovative solutions have helped us enhance our supply chain efficiency. Their expertise and commitment to quality are unmatched.',
      rating: 5,
    },
  ]

  return (
    <section className="section-padding bg-gray-50">
      <div ref={testimonialsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Trusted by leading brands across India. Here's what our satisfied customers have to say about us.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="reveal"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-teal-200 hover:shadow-xl transition-all h-full">
                {/* Quote Icon */}
                <div className="mb-6">
                  <Quote className="w-12 h-12 text-teal-100" />
                </div>

                {/* Rating */}
                <div className="flex mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="text-gray-700 leading-relaxed mb-8">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials

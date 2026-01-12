import React, { useEffect, useRef } from 'react'
import { Calendar, ArrowRight } from 'lucide-react'

const Blog = () => {
  const blogRef = useRef(null)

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

    const elements = blogRef.current?.querySelectorAll('.reveal')
    elements?.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const blogPosts = [
    {
      title: 'Paper Bags That Actually Make a Difference – Only at NeuPack Services',
      date: 'April 28, 2025',
      category: 'Operations',
      excerpt: 'Let\'s be honest — plastic bags had their time, but that time is over. Today, people care more than ever about the environment...',
      image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?w=800&h=500&fit=crop',
    },
    {
      title: 'Soft Net Rolls: The Gentle Protection Your Products Need',
      date: 'April 28, 2025',
      category: 'E-commerce',
      excerpt: 'When you\'re shipping or storing something delicate, the last thing you want is scratches, dents, or damage. That\'s where soft net rolls come in...',
      image: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=800&h=500&fit=crop',
    },
    {
      title: 'Optimize Your Warehouse with Efficient Packaging Workflows',
      date: 'April 26, 2025',
      category: 'Operations',
      excerpt: 'An efficient packaging workflow can dramatically impact your fulfillment operation\'s speed, accuracy, and labor costs...',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=500&fit=crop',
    },
  ]

  return (
    <section id="blog" className="section-padding bg-white">
      <div ref={blogRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Latest Blog Posts
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Stay updated with the latest trends, tips, and insights in packaging solutions
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="reveal"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-teal-200 hover:shadow-xl transition-all h-full">
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-semibold">
                      {post.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors leading-tight">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                    {post.excerpt}
                  </p>
                  
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-teal-600 font-semibold hover:text-teal-700 transition-colors"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Blog

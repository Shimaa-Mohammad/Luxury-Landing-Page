import React from 'react'
import { motion } from 'motion/react'
import { Quote } from 'lucide-react'

const clientStories = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    company: 'Private Residence, New York',
    review:
      'FORMA transformed our vision into a timeless home. Their attention to detail and commitment to quality exceeded every expectation.',
  },
  {
    id: 2,
    name: 'James Carter',
    company: 'Carter Developments',
    review:
      'The team delivered an exceptional commercial project that perfectly balanced functionality, sustainability, and aesthetics.',
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    company: 'Cultural Arts Foundation',
    review:
      'From concept to completion, FORMA demonstrated creativity, professionalism, and a deep understanding of our mission.',
  },
]

function TestimonialsSection() {
  return (
    <div className="p-32">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-xl"
      >
        <h2 className="opacity-30 text-sm">Testimonials</h2>
        <h1 className="font-serif text-6xl pt-8 leading-tight">
          Client Stories
        </h1>
      </motion.div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
        {clientStories.map(({ id, name, company, review }, index) => (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: index * 0.15,
              ease: 'easeOut',
            }}
            className="group relative border border-gray-200 p-8 hover:border-gray-400 hover:-translate-y-2 transition-all duration-500 ease-in-out"
          >
            <Quote
              size={48}
              strokeWidth={1.5}
              className="mb-6 text-gray-300 group-hover:text-gray-500 transition-colors duration-500"
            />

            <p className="text-gray-600 leading-8 text-lg">
              {review}
            </p>

            <div className="mt-8 pt-6 border-t border-gray-100">
              <h3 className="font-serif text-xl">{name}</h3>
              <p className="text-sm text-gray-400 mt-2">{company}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default TestimonialsSection
import React from 'react'
import { motion } from 'motion/react'

const benefits = [
  {
    id: 1,
    title: 'Tailored Design Solutions',
    description:
      'Every project is uniquely crafted to reflect your vision, lifestyle, and long-term goals.',
  },
  {
    id: 2,
    title: 'Sustainable Approach',
    description:
      'We integrate environmentally responsible strategies to create efficient and future-ready spaces.',
  },
  {
    id: 3,
    title: 'End-to-End Project Management',
    description:
      'From concept development to final delivery, we oversee every detail with precision and care.',
  },
  {
    id: 4,
    title: 'Award-Winning Expertise',
    description:
      'Our multidisciplinary team brings years of experience across residential, commercial, and cultural projects.',
  },
  {
    id: 5,
    title: 'Timeless Architectural Quality',
    description:
      'We create spaces that balance innovation, functionality, and lasting aesthetic value.',
  },
]
function OurBenifits() {
  return (
       <div className="flex flex-col lg:flex-row justify-between gap-16 p-32 mt-16 bg-gray-100">

      {/* LEFT TITLE */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-xl"
      >
        <h2 className="opacity-30 text-sm">Why FORMA</h2>
        <h1 className="font-serif text-6xl pt-8 leading-tight">
          Why Architects and Clients Choose FORMA
        </h1>
      </motion.div>
       <div className="flex flex-col gap-8 max-w-xl">
       {benefits.map(({ id, title, description }, index) => (
  <motion.div
    key={id}
    initial={{ opacity: 0, x: 40 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{
      duration: 0.6,
      delay: index * 0.1,
    }}
    className="flex items-start gap-8 border-b border-gray-300 py-8"
  >
    <span className="shrink-0 text-md  text-gray-300">
      {String(id).padStart(2, '0')}
    </span>

    <article>
      <h2 className="mb-1 text-md font-medium ">
        {title}
      </h2>

      <p className="text-sm  text-gray-500">
        {description}
      </p>
    </article>
  </motion.div>
))}
      </div>
    </div>
  )
}

export default OurBenifits

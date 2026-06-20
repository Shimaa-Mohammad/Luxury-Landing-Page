import React from 'react'
import { motion } from 'motion/react'

const recognitions = [
  {
    id: 1,
    year: '2025',
    title: 'Best Residential Architecture Award',
    organization: 'International Design Council',
  },
  {
    id: 2,
    year: '2024',
    title: 'Urban Design Excellence Award',
    organization: 'Global Architecture Forum',
  },
  {
    id: 3,
    year: '2023',
    title: 'Sustainable Building Recognition',
    organization: 'Green Future Institute',
  },
  {
    id: 4,
    year: '2022',
    title: 'Interior Design Innovation Award',
    organization: 'Design Excellence Association',
  },
  {
    id: 5,
    year: '2021',
    title: 'Top Emerging Architecture Studio',
    organization: 'Architecture & Design Magazine',
  },
  {
    id: 6,
    year: '2020',
    title: 'Cultural Landmark Project Award',
    organization: 'International Architecture Awards',
  },
]

function Reward() {
  return (
    <div className="p-32 bg-gray-100" id="awards">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="opacity-30 text-sm">Accolades</h2>
        <h1 className="font-serif text-6xl pt-8">
          Recognition
        </h1>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 mt-16">
        {recognitions.map(({ id, organization, title, year }, index) => (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: index * 0.12,
              ease: 'easeOut',
            }}
            className="group border-b border-r border-gray-300 p-8 hover:bg-white hover:border-gray-500 transition-all duration-500 ease-in-out"
          >
            <p className="text-sm text-gray-400">
              {year}
            </p>

            <h2 className="mt-4 font-serif text-xl group-hover:translate-x-1 transition-transform duration-300">
              {title}
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              {organization}
            </p>
          </motion.div>
        ))}
      </div>

    </div>
  )
}

export default Reward
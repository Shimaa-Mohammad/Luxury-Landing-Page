import React from 'react'
import {motion} from "motion/react"

const companies = [
    "Zaha Hadid Architects",
    "Adjaye Associates",
    "Bjarke Ingels Group",
    "Foster + Partners",
    "SOM",
    "Gensler"
]
function Companies() {
  return (
    <motion.section className="px-32 mt-16" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, ease: 'easeInOut' }}>
      <div className="flex items-center justify-center gap-12 border-y border-gray-300 py-16">
        <h2 className="text-gray-500 text-sm">Trusted By</h2>

        {companies.map((company) => (
          <h2
            key={company}
            className="text-gray-300 font-normal  text-md hover:text-gray-800 transition-colors duration-300"
          >
            {company}
          </h2>
        ))}
      </div>
    </motion.section>
  )
}

export default Companies

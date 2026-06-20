import React from 'react'
import { Link } from 'react-router'
import {motion} from "motion/react"


const protofileImages = [
  {
    id: 1,
    image: '/images/portofilio1.jpg',
    title: 'Residential',
  },
  {
    id: 2,
    image: '/images/portofilio2.jpg',
    title: 'Commercial',
  },
  {
    id: 3,
    image: '/images/portofilio3.jpg',
    title: 'Interior',
  },
  {
    id: 4,
    image: '/images/portofilio4.jpg',
    title: 'Urban Design',
  },
  {
    id: 5,
    image: '/images/portofilio5.jpg',
    title: 'Cultural',
  },
  {
    id: 6,
    image: '/images/portofilio6.jpg',
    title: 'Landscape',
  },
]

function PortofolioSection() {
  return (
    <div 
     
    className="p-32 mt-16 bg-black text-gray-100" id="PortofolioSection">
      <h2 className="opacity-75">Our Portfolio</h2>
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeInOut' }}
      className='flex items-center justify-between'>

      <h1 className="font-serif text-6xl pt-8">Selected Works</h1>
      <Link href="/HeroSection">
      View All 
      </Link>
      </motion.div>

      <motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1, ease: 'easeInOut' }}
  className="grid grid-cols-3 gap-8 mt-16"
>
 {protofileImages.map(({ id, image, title }, index) => {
    const isBig = index % 4 === 0 || index % 4 === 3

    return (
      <div
        key={id}
        className={`relative group overflow-hidden ${
          isBig ? 'col-span-2' : 'col-span-1'
        }`}
      >
        <img
          src={image}
          alt={title}
          className="w-full h-[400px] object-cover transition-transform duration-300 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end justify-start">
          <p className="text-white text-lg tracking-wide p-8 font-serif">
            {title}
          </p>
        </div>
      </div>
    )
  })}
</motion.div>

    </div>
  )
}

export default PortofolioSection
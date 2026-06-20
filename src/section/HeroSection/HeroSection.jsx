import { Button } from '@base-ui/react'
import React from 'react'
import {motion} from "motion/react"
const heroButtons = [
  {
    id: 1,
    title: 'View Our Work',
    variant: 'primary',
  },
  {
    id: 2,
    title: 'Start Project ',
      variant: 'secondary',
  }

]
const baseButtonClasses =
  'text-sm font-medium p-5 border border-white transition-all duration-300'

function HeroSection() {
  return (
    <div className="hero-bg text-white ">
    
      <motion.div className='flex flex-col gap-6 max-w-4xl  p-32' 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeInOut' }}
      >
        <h1 className='text-7xl  font-serif'>Designing Spaces
          That Define
          The Future</h1>
        <p className="p-8 text-lg font-sm">Award-winning architecture and urban design
          studio crafting iconic residential villas,
          cultural institutions, and urban masterplans across
          New York, London, and Tokyo.
        </p>
        <div className="flex gap-4">
          {heroButtons.map(({ id, title, variant }) => {
            const buttonClasses =
              variant === 'primary'
                ? `${baseButtonClasses} bg-white text-gray-900`
                : `${baseButtonClasses} text-white hover:bg-white hover:text-gray-900 transition duration-500`

            return (
              <Button key={id} className={buttonClasses}>
                {title}
              </Button>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}

export default HeroSection
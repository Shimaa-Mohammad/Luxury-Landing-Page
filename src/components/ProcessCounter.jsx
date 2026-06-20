import { animate, useMotionValue, useTransform } from 'framer-motion'
import React, { useEffect } from 'react'
import { motion } from 'motion/react'

function ProcessCounter({value}) {
    const count = useMotionValue(0)

  const rounded = useTransform(count, (latest) => //0---> 15
    Math.round(latest) //1.2.3,4.........,15
  )

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 3,
    })

    return () => controls.stop()
  }, [count, value])

  return <motion.span>{rounded}</motion.span>
 
  
}

export default ProcessCounter

import { Button } from '@base-ui/react'
import React from 'react'
import { motion } from 'motion/react'

function ContactUs() {
  return (
    <section className="bg-black text-white flex flex-col items-center justify-center text-center px-8 py-28">

      {/* Subtitle */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="tracking-widest text-gray-400 uppercase text-sm opacity-60"
      >
        Begin Your Project
      </motion.h2>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="mt-6 max-w-4xl text-5xl md:text-6xl font-serif leading-tight"
      >
        Ready to Build Something Extraordinary?
      </motion.h1>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-10 max-w-2xl text-gray-400 leading-8"
      >
        Every great building begins with a conversation. Tell us about your
        vision and we will show you how FORMA can bring it to life.
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-10 flex flex-wrap justify-center gap-4"
      >
        <Button className="px-6 py-3 bg-white text-black hover:scale-105 transition-transform duration-300">
          Book a Consultation
        </Button>

        <Button className="px-6 py-3 border border-white text-white hover:bg-white hover:text-black transition-all duration-300">
          Contact Us
        </Button>
      </motion.div>

    </section>
  )
}

export default ContactUs
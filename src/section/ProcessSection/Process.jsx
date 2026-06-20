import React from 'react'
import { motion } from 'motion/react'


const steps = [
    {
        id: 1,
        title: 'Discovery',
        description:
            'We begin by understanding your vision, goals, site conditions, and project requirements.',
    },
    {
        id: 2,
        title: 'Concept Design',
        description:
            'Our team develops creative concepts, sketches, and spatial strategies tailored to your needs.',
    },
    {
        id: 3,
        title: 'Design Development',
        description:
            'The selected concept is refined through detailed plans, materials, and technical studies.',
    },
    {
        id: 4,
        title: 'Construction Documentation',
        description:
            'We prepare comprehensive drawings and specifications to ensure accurate execution.',
    },
    {
        id: 5,
        title: 'Project Delivery',
        description:
            'We oversee the final stages to ensure the completed project meets the highest standards.',
    },
]
function Process() {
    return (
        <div className='p-32' id="process">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="max-w-xl"
            >
                <h2 className="opacity-30 text-sm">How We Work</h2>
                <h1 className="font-serif text-6xl pt-8 leading-tight">
                    From Vision to Reality
                </h1>
            </motion.div>
            <div className="grid grid-cols-5 gap-8 mt-16">

                {steps.map(({ id, title, description }, index) => (
                    <motion.div
                        key={id}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.6,
                            delay: index * 0.15,
                            ease: 'easeOut',
                        }}
                        className="relative"
                    >
                        {/* Number + Line */}
                        <div className="flex items-center mb-8">
                            <motion.span
                                initial={{ scale: 0.8, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.4,
                                    delay: index * 0.15,
                                }}
                                className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-300 font-sans"
                            >
                                {String(id).padStart(2, '0')}
                            </motion.span>

                            {id !== steps.length && (
                                <motion.div
                                    initial={{ scaleX: 0 }}
                                    whileInView={{ scaleX: 1 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.8,
                                        delay: index * 0.15,
                                    }}
                                    className="h-px flex-1 bg-gray-300 origin-left"
                                />
                            )}
                        </div>

                        {/* Content */}
                        <h3 className="mb-3 font-serif text-xl">
                            {title}
                        </h3>

                        <p className="text-sm leading-7 text-gray-500">
                            {description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

export default Process

import React from 'react'
import { motion } from 'motion/react'
import {
    Building2,
    Landmark,
    Home,
    Trees,
    PencilRuler,
    Map,
    Icon,
} from 'lucide-react'

const ourExpertise = [
    {
        id: 1,
        title: 'Residential Architecture',
        description:
            'Designing luxury villas, private residences, and bespoke living spaces tailored to modern lifestyles.',
        icon: Home,
    },
    {
        id: 2,
        title: 'Commercial Projects',
        description:
            'Creating innovative office buildings, retail spaces, and mixed-use developments that inspire growth.',
        icon: Building2,
    },
    {
        id: 3,
        title: 'Urban Planning',
        description:
            'Developing sustainable masterplans that connect communities and enhance urban experiences.',
        icon: Map,
    },
    {
        id: 4,
        title: 'Cultural Institutions',
        description:
            'Designing museums, galleries, and public landmarks that celebrate culture and identity.',
        icon: Landmark,
    },
    {
        id: 5,
        title: 'Landscape Design',
        description:
            'Integrating architecture with nature through thoughtful outdoor environments and public spaces.',
        icon: Trees,
    },
    {
        id: 6,
        title: 'Interior Design',
        description:
            'Crafting elegant interior environments that combine functionality, comfort, and aesthetics.',
        icon: PencilRuler,
    },
]
function Expertise() {
    return (
        <div className="p-32 mt-16  text-gray-800" id="services">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="opacity-30 text-sm">WHAT WE DO</h2>
                <h1 className="font-serif text-6xl pt-8">
                    Our Expertise
                </h1>
            </motion.div>
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16"
            >
                {ourExpertise.map(({ id, title, description, icon: Icon }, index) => (
                    <motion.div
                        key={id}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.6,
                            delay: index * 0.1,
                            ease: 'easeOut',
                        }}
                        className="group cursor-pointer p-8 border border-transparent hover:border-gray-300 hover:-translate-y-2 transition-all duration-500 ease-in-out"
                    >
                        <Icon
                            size={20}
                            className="mb-6 text-gray-300 transition-colors duration-500 group-hover:text-black"
                        />

                        <h2 className="mb-4 text-xl font-serif">
                            {title}
                        </h2>

                        <p className="text-sm leading-7 text-gray-400">
                            {description}
                        </p>
                    </motion.div>
                ))}
            </motion.div>

        </div>
    )
}

export default Expertise

import React, { useState } from 'react'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from '@/components/ui/navigation-menu'
import { Link } from 'react-router'
import { Menu, X } from 'lucide-react'

function Navbar() {
  const [open, setOpen] = useState(false)

const items = [
  {
    label: 'Work',
    to: '#PortofolioSection',
  },
  {
    label: 'Services',
    to: '#services',
  },
  {
    label: 'Process',
    to: '#process',
  },
  {
    label: 'Award',
    to: '#awards',
  },
  {
    label: 'Studio',
    to: '#studio',
  },
]
  return (
<header className="fixed top-0 left-0 w-full z-50 px-6 py-4 bg-black/30">    <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-md tracking-[0.2em] text-2xl  uppercase text-white">
          <span className="font-serif">Form</span> Studio
        </h1>

        {/* Desktop Nav */}
        <div className="hidden md:block">
          <NavigationMenu>
            <NavigationMenuList className="flex items-center gap-8">
              {items.map(({label,to}) => (
                <NavigationMenuItem key={label}>
                  <a
                    href={to}
                    className="relative text-md font-bold text-white hover:text-gray-200 after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {label}
                  </a>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* CTA Desktop */}
        <button className="hidden md:block text-sm px-5 py-2 border border-white text-white hover:bg-white hover:text-black transition-all duration-300">
          Get in Touch
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden mt-4 flex flex-col gap-4 px-6 pb-6 border-t border-white/10">
          {items.map((item) => (
            <Link
              key={item}
              to={`/${item.toLowerCase()}`}
              className="text-white text-sm py-2 border-b border-white/10"
              onClick={() => setOpen(false)}
            >
              {item}
            </Link>
          ))}

          <button className="mt-4 text-sm px-5 py-2 border border-white text-white">
            Get in Touch
          </button>
        </div>
      )}
    </header>
  )
}

export default Navbar
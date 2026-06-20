import React from 'react'

function Footer() {
  return (
    <footer className="bg-gray-900 text-white px-6 py-12 md:px-12 md:py-20 mt-16 md:mt-32 w-full" id="studio">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12">

        {/* Brand */}
        <div className="flex flex-col">
          <h2 className="text-3xl font-serif text-white">FORMA</h2>
          <p className="text-gray-400 mt-4 leading-7 text-sm max-w-xs">
            Architecture studio crafting timeless spaces through innovation, precision, and elegance.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-white font-semibold mb-4">Navigation</h3>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li className="hover:text-white transition cursor-pointer">Home</li>
            <li className="hover:text-white transition cursor-pointer">About</li>
            <li className="hover:text-black transition cursor-pointer">Projects</li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold mb-4">Services</h3>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li className="hover:text-white transition cursor-pointer">Residential</li>
            <li className="hover:text-white transition cursor-pointer">Commercial</li>
            <li className="hover:text-white transition cursor-pointer">Interior Design</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>
          <address className="text-gray-400 text-sm leading-7 not-italic">
            New York, USA <br />
            info@forma.com <br />
            +1 (555) 123-456
          </address>
        </div>
      </div>

      {/* Bottom */}
      <div className="max-w-7xl mx-auto border-t border-gray-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs md:text-sm gap-4">
        <p>© {new Date().getFullYear()} FORMA. All rights reserved.</p>

        <div className="flex gap-6">
          <span className="hover:text-white transition cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white transition cursor-pointer">Terms</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
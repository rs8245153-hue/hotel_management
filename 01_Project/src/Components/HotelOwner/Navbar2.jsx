import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaHotel } from "react-icons/fa6";
import { UserButton } from '@clerk/clerk-react'

const Navbar2 = () => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className='fixed top-0 left-0  w-full flex items-center justify-between px-4 md:px-8 border-b border-gray-300 py-3 bg-white transition-all duration-300'>
      <Link to='/' className="flex items-center gap-2">
        <FaHotel
          className={`text-2xl ${isScrolled ? "text-gray-700" : "text-black"}`}
        />
        <span
          className={`font-semibold text-2xl ${isScrolled ? "text-gray-700" : "text-black"}`}
        >
          Quick booking
        </span>
      </Link>
      <UserButton />
    </div>
  )
}

export default Navbar2
import React from 'react'
import Title from './Title'
import Testimonialuser from './Testimonialuser'

const Testimonial = () => {
  return (
    <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 bg-Slate-50 pt-20 pb-30 '>
        <Title title="What Our Guests Say" subtitle="Discover why discerning travalers consistently chose QuickStay for their exclusive and luxurious accommodations around the world."/>
        <Testimonialuser />
    </div>
  )
}

export default Testimonial
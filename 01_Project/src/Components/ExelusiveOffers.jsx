import React from 'react'
import Title from './Title'
import { FaArrowRight } from "react-icons/fa6";
import Seaone from '../assets/sea 1.png'
import Seatwo from '../assets/sea 2.png'
import Seathree from '../assets/sea 3.png'

const ExelusiveOffers = () => {
    const exclusiveOffers = [
        {
              id: 1,
                  image: [Seaone],
                  pricePerNight: 20,
                  title:"Summeer Escape Package",
                  description:"Enjoy a complimantary night and daily breakfast",
                  expiryDate:"Aug 31",
                  
                 
        },
         {
              id: 2,
                  image: [Seatwo],
                  pricePerNight: 25,
                  title:"Romantic Getaway",
                  description:"Special couples package including spa treatment",
                  expiryDate:"Sep 15",

                
        },
         {
              id: 3,
                  image: [Seathree],
                  pricePerNight: 15,
                  title:"Luxury Retert",
                  description : "Book 60 days advance and save on your stay at any of our luxury properties worldwide.",
                  expiryDate: 'Sep 25',
                  
               
        },
    ]
  return (
    <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 xl:px-32 pt-20 pb-30'>
        <div className='flex flex-col md:flex-row items-center justify-between w-full'>
           <Title align='left' title='Exclusive Offers' subtitle='Take advantage of our limited-time offers and special packages to enhance your stay and create unforgettable memories.'/>
          <button className='group flex items-center gap-2 font-medium cursor-pointer max-md:mt-12' >
            View All offfers
            <FaArrowRight className='group-hover:translate-x-1 transition-all'/>
          </button>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12'>
            {
                exclusiveOffers.map((item)=>
                   <div key={item.id} className='group relative flex flex-col items-start justify-between gap-1 pt-12 md:pt-18 px-4 md:pt-18 px-4 rounded-xl text-white bg-no-repeat bg-cover bg-center'style={{backgroundImage:`url(${item.image})`}}>
                       <p className='px-3 py-1 absolute top-4 left-4 text-xs bg-white text-gray-800 font-medium rounded-full'>{item.pricePerNight}% OFF</p>
                       <div>
                        <p className='text-2xl font-medium font-playfair'>{item.title}</p>
                        <p >{item.description}</p>
                        <p className='text-xs text-white/70 mt-3'>Expires {item.expiryDate}</p>
                       </div>
                       <button className='flex items-center gap-2 font-medium cursor-pointer mt-4 mb-5'>View Offers
                        <FaArrowRight className='group-hover:translate-x-1 transition-all'/>
                       </button>
                       
                   </div>
                )
            }
        </div>
    </div>
  )
}

export default ExelusiveOffers

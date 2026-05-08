import React from "react";
import HotelCard from "./HotelCard";
import Imageone from "../assets/Image1.png";
import Imagetwo from "../assets/Image2.png";
import Imagethree from "../assets/Image3.png";
import Imagefour from "../assets/Image4.png";
import Title from "./Title";
import { useNavigate } from "react-router-dom";

const FeaturedDestination = () => {
  const navigate = useNavigate()
  const roomsDummyData = [
    {
      id: 1,
      image: [Imageone],
      pricePerNight: 120,
      hotel: {
        name: "Grand Palace Hotel",
        address: "New York, USA",
      },
    },
    {
      id: 2,
      image: [Imagetwo],
      pricePerNight: 95,
      hotel: {
        name: "Sea View Resort",
        address: "Miami, USA",
      },
    },
    {
      id: 3,
      image: [Imagethree],
      pricePerNight: 150,
      hotel: {
        name: "Mountain Escape Lodge",
        address: "Denver, USA",
      },
    },
    {
      id: 4,
      image: [Imagefour],
      pricePerNight: 200,
      hotel: {
        name: "Royal Luxury Suites",
        address: "Los Angeles, USA",
      },
    },
  ];

  return (
    <div className="flex flex-col items-center px-6 md;px-24 bg-slate-50 py-20">
      <Title title='Featured Destination' subtitle='Discover our handpicked selection of expcetional properties around the world , offering unparalled luxury and unforgettable experiences.'/>
        <div className="flex flex-wrap items-center justify-center gap-6 mt-20">
      {roomsDummyData.map((room, index) => (
        <HotelCard key={room.id} room={room} index={index} />
      ))}
    </div>
    <button 
    onClick={()=>{
      navigate('/rooms'); 
      scrollTo(0,0)
    }}
     className="my-16 px-4 py-2 text-sm font-medium border border-gray-300 rounded bg-white hover:bg:gray-50 transation-all cursor-pointer" >
      View All Destination
    </button>
    </div>
  
  );
};

export default FeaturedDestination;

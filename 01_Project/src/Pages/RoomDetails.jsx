import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { exclusiveOffers, roomImages } from "../Place/roomData";
import { FaMapMarkerAlt } from "react-icons/fa";
import { roomCommonData } from "../Place/RoomCommonData";

const RoomDetails = () => {
  const { id } = useParams();
  const room = exclusiveOffers.find((item) => item.id === Number(id));
  const [mainImage, setMainImage] = useState(
    room
      ? Array.isArray(room.image)
        ? room.image[0]
        : room.image
      : null
  );

  if (!room) return null;

  return (
    <div className="py-28 md:py-32 px-4 md:px-16 lg:px-24 xl:px-32">
      {/* Room Details */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-2">
        <h1 className="text-3xl md:text-4xl font-playfair">
          {room.hotel.name}
          <span className="font-inter text-sm ml-2">({room.roomType})</span>
        </h1>

        <p className="text-xs font-inter py-1.5 px-3 text-white bg-orange-500 rounded-full">
          20% OFF
        </p>
      </div>

      {/* Room Rating & Address */}
      <div className="mt-4">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, index) => (
            <span key={index}>
              {index < Math.floor(room.rating) ? "⭐" : "☆"}
            </span>
          ))}
          <span className="text-sm text-gray-600 ml-2">({room.rating})</span>
        </div>

        <p className="text-sm text-gray-500 mt-1">200+ reviews</p>

        <div className="flex items-center text-gray-500 text-sm mt-2">
          <FaMapMarkerAlt className="mr-1 text-red-500" />
          <span>{room.hotel.address}</span>
        </div>
      </div>

      {/* Room Images */}
      <div className="flex flex-col lg:flex-row mt-6 gap-6">
        <div className="lg:w-1/2 w-full">
          <img
            src={mainImage}
            alt="Room Image"
            className="w-full rounded-xl shadow-lg object-cover"
          />
        </div>
        <div className="grid grid-cols-2 gap-4 lg:w-1/2 w-full">
          {room &&
            roomImages &&
            roomImages.length > 0 &&
            roomImages.map((img, index) => (
              <img
                onClick={() => setMainImage(img)}
                key={index}
                src={img}
                alt="Room Image"
                className={`w-full rounded-xl shadow-md object-cover cursor-pointer ${mainImage === img ? "ring-4 ring-orange-500" : ""}`}
              />
            ))}
        </div>
      </div>
      {/* Room highlights */}
      <div className="flex flex-cols md:flex-row md:justify-between mt-10">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl md:text-4xl font-playfair">
            Experience luxury like Never Before
          </h2>
          <div className="flex flex-wrap items-center mt-3 mb-6 gap-4">
            {room.amenities.map((item, index) => {
              const Icon = item.icon; // 👈 extract component
              return (
                <div
                  key={index}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100"
                >
                  <Icon className="text-orange-500" size={18} />
                  <span className="text-sm text-gray-600">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
        {/* Room Price  */}
        <p className="text-xl font-bold text-green-600 mt-4">
          ₹{room.pricePerNight}/night
        </p>
      </div>
      {/* Checking Checkout Form */}
      <form className="flex flex-col md:flex-row items-start md:items-center justify-between bg-white shadow-[0px_0px_20px_rgba(0,0,0,0.15)] p-6 rounded-xl mx-auto mt-7 max-w-6xl">
        <div className="flex flex-col flex-wrap md:flex-row items-start md:items-center gap-4 md:gap-10 text-gray-500">
          {/* Check in */}
          <div className="flex flex-col">
            <label htmlFor="checkInDate" className="font-medium">
              Check-In
            </label>
            <input
              type="date"
              id="checkInDate"
              placeholder="Check-In"
              className="w-full rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none"
              required
            />
          </div>
          {/* Check out */}
          <div className="flex flex-col">
            <label htmlFor="checkOutDate" className="font-medium">
              Check-Out
            </label>
            <input
              type="date"
              id="checkOutDate"
              placeholder="Check-Out"
              className="w-full rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none"
              required
            />
          </div>
          {/* guests */}
          <div className="flex flex-col">
            <label htmlFor="guests" className="font-medium">
              Guests
            </label>
            <input
              type="number"
              id="guests"
              min="0"
              placeholder="Number of Guests"
              className="w-full rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none"
              required
            />
          </div>
        </div>
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition-all duration-300 transform text-white rounded-md max-md:w-full max-md:mt-6 md:px-24 py-3 md:py-4 text-base cursor-pointer flex-shrink-0"
        >
          Check Availability
        </button>
      </form>
      {/* Common specification */}
      <div className="mt-15 space-y-4">
        {roomCommonData.map((spec, index) => {
          const Icon = spec.icon;
          return (
            <div key={index} className="flex items-start gap-3">
              <Icon className="text-indigo-600 mt-1" size={20} />
              <div>
                <p className="text-base font-medium">{spec.title}</p>
                <p className="text-gray-500 text-sm">{spec.description}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div>
        <p className="max-w-3xl border-y border-ghray-300 my-15 py-10 text-gray-500">
          Indulge in unmatched comfort and elegance in our beautifully designed
          room. Featuring modern interiors, premium bedding, and world-class
          amenities, this space is crafted to provide a relaxing and memorable
          stay.
        </p>
      </div>
      {/* Hosted By */}
      <div className="flex items-center gap-4 mt-10">
        <div className="flex gap-4">
          <img
            src={room.hotel.owner.image}
            alt="Hosted by"
            className="w-12 h-12 rounded-full md:h-18 md:w-18 object-cover"
          />
          <div>
            <p className="text-lg md:text-xl">Hosted by {room.hotel.name}</p>
            <div className="flex items-center mt-1">
               <div className="flex items-center gap-1">
          {[...Array(5)].map((_, index) => (
            <span key={index}>
              {index < Math.floor(room.rating) ? "⭐" : "☆"}
            </span>
          ))}
          <span className="text-sm text-gray-600 ml-2">({room.rating})</span>
          <span>200+ reviews</span>
        </div>   
                  
              
            </div>
          </div>
        </div>
      </div>
      <button className="px-6 py-2.5 mt-4 rounded text-white bg-indigo-600 hover:bg-indigo-700 transition-all cursor-pointer">
        Contact Now
      </button>
    </div>
  );
};

export default RoomDetails;
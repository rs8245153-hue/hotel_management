import React from "react";
import { useNavigate } from "react-router-dom";
import { exclusiveOffers } from "./roomData";
import { FaMapMarkerAlt } from "react-icons/fa";

const AllRoomsData = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col lg:flex-row gap-8 p-6">
      {/* LEFT SIDE – ROOMS */}
      <div className="flex-1">
        {exclusiveOffers.map((room) => (
          <div
            key={room.id}
            className="flex flex-col md:flex-row gap-6 py-8 border-b border-gray-300"
          >
            {/* Image */}
            <img
              onClick={() => {
                navigate(`/rooms/${room.id}`);
                window.scrollTo(0, 0);
              }}
              src={room.image}
              alt="hotel-img"
              className="h-60 md:w-1/3 rounded-xl shadow-lg object-cover cursor-pointer"
            />

            {/* Content */}
            <div className="flex-1">
              <div className="flex items-center text-gray-500 text-sm">
                <FaMapMarkerAlt className="mr-1 text-red-500" />
                <span>{room.hotel.address}</span>
              </div>

              <p className="text-gray-800 text-2xl font-semibold mt-1">
                {room.hotel.name}
              </p>

              {/* Rating */}
              <div className="flex items-center gap-1 mt-2">
                {[...Array(5)].map((_, index) => (
                  <span key={index}>
                    {index < Math.floor(room.rating) ? "⭐" : "☆"}
                  </span>
                ))}
                <span className="text-sm text-gray-600 ml-2">
                  ({room.rating})
                </span>
              </div>

              <p className="text-sm text-gray-500 mt-1">200+ reviews</p>

              {/* Amenities */}
              <div className="flex flex-wrap gap-3 mt-4">
                {room.amenities.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-50 text-indigo-600 text-sm"
                    >
                      <Icon size={16} />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>

              {/* Price */}
              <div className="mt-6 flex justify-between items-center">
                <div>
                  <p className="text-2xl font-bold text-indigo-600">
                    ₹{room.pricePerNight}
                  </p>
                  <p className="text-sm text-gray-500">per night</p>
                </div>

                <button
                  onClick={() => navigate(`/rooms/${room.id}`)}
                  className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllRoomsData;

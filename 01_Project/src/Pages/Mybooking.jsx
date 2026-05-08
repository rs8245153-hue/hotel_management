import React, { useState } from "react";
import Title from "../Components/Title";
import { exclusiveOffers } from "../Place/roomData";
import { IoLocationSharp } from "react-icons/io5";
import { FaUsers } from "react-icons/fa";

const Mybooking = () => {
  const [bookings] = useState(exclusiveOffers);

  return (
    <div className="py-28 md:pt-32 px-4 md:px-16 lg:px-24 xl:px-32">
      <Title
        title="My Bookings"
        subtitle="Easily manage past, current, and upcoming hotel reservations in one place."
        align="left"
      />

      <div className="max-w-6xl mt-8 w-full text-gray-800">
        {/* Header */}
        <div className="hidden md:grid md:grid-cols-[3fr_2fr_1fr] border-b border-gray-300 font-medium text-base py-3">
          <div>Hotels</div>
          <div className="text-center">Date & Timings</div>
          <div className="text-center">Payment Status</div>
        </div>

        {bookings.map((booking) => (
          <div
            key={booking.id}
            className="grid grid-cols-1 md:grid-cols-[3fr_2fr_1fr] border-b border-gray-200 py-8 first:border-t gap-6 md:gap-0"
          >
            {/* 🏨 Hotel Details */}
            <div className="flex flex-col md:flex-row gap-4">
              <img
                src={
                  Array.isArray(booking.image)
                    ? booking.image[0]
                    : booking.image
                }
                alt="Hotel"
                className="md:w-44 h-32 rounded-xl shadow-md object-cover"
              />

              <div className="flex flex-col gap-2">
                <p className="font-semibold text-lg">
                  {booking.hotel?.name}
                  <span className="text-sm text-gray-500 ml-2">
                    ({booking.roomType})
                  </span>
                </p>

                <div className="flex items-center text-gray-500 text-sm">
                  <IoLocationSharp className="mr-1 text-red-500" />
                  <span>{booking.hotel?.address}</span>
                </div>

                <div className="flex items-center text-gray-500 text-sm">
                  <FaUsers className="mr-1 text-indigo-500" />
                  <span>Guests: 2</span>
                </div>

                <p className="text-base font-semibold text-green-600">
                  ₹{booking.pricePerNight} / night
                </p>
              </div>
            </div>

            {/* 📅 Date & Time */}
            <div className="flex justify-start md:justify-center items-center">
              <div className="flex items-center gap-6 bg-white px-6 py-4 rounded-2xl border border-gray-200 shadow-md w-full md:w-auto">
                {/* Check In */}
                <div className="flex flex-col">
                  <span className="text-xs text-gray-400 uppercase tracking-wide">
                    Check-In
                  </span>
                  <span className="text-base font-semibold text-gray-800">
                    {new Date(booking.checkInDate).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  <span className="text-sm text-indigo-600 font-medium">
                    {new Date(booking.checkInDate).toLocaleTimeString("en-IN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>

                <div className="h-12 w-px bg-gray-300"></div>

                {/* Check Out */}
                <div className="flex flex-col">
                  <span className="text-xs text-gray-400 uppercase tracking-wide">
                    Check-Out
                  </span>
                  <span className="text-base font-semibold text-gray-800">
                    {new Date(booking.checkOutDate).toLocaleDateString(
                      "en-IN",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      },
                    )}
                  </span>
                  <span className="text-sm text-purple-600 font-medium">
                    {new Date(booking.checkOutDate).toLocaleTimeString(
                      "en-IN",
                      {
                        hour: "2-digit",
                        minute: "2-digit",
                      },
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* 💳 Payment Status */}
            <div className="flex flex-col items-center justify-center gap-3">
              {/* Status Badge */}
              <span
                className={`px-4 py-1.5 text-xs font-bold rounded-full text-white shadow-md
    ${
      booking.isPaid
        ? "bg-gradient-to-r from-green-400 to-green-600"
        : "bg-gradient-to-r from-red-400 to-red-600"
    }`}
              >
                {booking.isPaid ? "Paid" : "Unpaid"}
              </span>

              {/* Pay Now Button (Only if Unpaid) */}
              {!booking.isPaid && (
                <button
                  className="px-5 py-2 text-xs font-semibold rounded-lg 
                            bg-gradient-to-r from-indigo-500 to-purple-600 
                            text-white shadow-lg 
                            hover:shadow-xl hover:scale-105 
                            transition-all duration-300"
                >
                  💳 Pay Now
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Mybooking;

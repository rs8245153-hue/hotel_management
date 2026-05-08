import React, { useState } from "react";
import Title from "../Components/Title";
import { FaHotel, FaUsers, FaStar } from "react-icons/fa";

const AboutPage = () => {
  const [darkMode, setDarkMode] = useState(false);

  const features = [
    {
      id: 1,
      title: "Premium Rooms",
      desc: "Experience luxury with our well-designed and comfortable rooms.",
      icon: <FaHotel className="h-8 w-8" />,
    },
    {
      id: 2,
      title: "Trusted by Guests",
      desc: "Thousands of happy customers trust our hotel services.",
      icon: <FaUsers className="h-8 w-8" />,
    },
    {
      id: 3,
      title: "Top Rated",
      desc: "Highly rated hotel with excellent service and facilities.",
      icon: <FaStar className="h-8 w-8" />,
    },
  ];

  return (
    <div
      className={`min-h-screen px-4 md:px-10 py-20 transition-all duration-500 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-800"
      }`}
    >
      {/* Toggle Button */}
      <div className="flex justify-end mb-5">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* Title */}
      <Title
        align="center"
        font="outfit"
        title="About Our Hotel"
        subtitle="Discover comfort, luxury, and convenience in one place."
      />

      {/* About Section */}
      <div className="grid md:grid-cols-2 gap-10 items-center mt-10">
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
          alt="hotel"
          className="rounded-xl shadow-lg w-full h-80 object-cover"
        />

        <div>
          <h2 className="text-2xl font-semibold mb-4">
            Welcome to Our Hotel Management System
          </h2>
          <p className="text-sm leading-6 mb-3">
            Our hotel management platform helps you manage bookings, rooms, and
            customer experiences efficiently. Designed with modern technology,
            it ensures smooth operations and better customer satisfaction.
          </p>
          <p className="text-sm leading-6">
            Whether you are a hotel owner or a guest, our system provides a
            seamless experience with real-time updates and easy navigation.
          </p>
        </div>
      </div>

      {/* Features */}
      <div className="mt-16">
        <h2 className="text-xl font-semibold text-center mb-8">
          Why Choose Us
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item) => (
            <div
              key={item.id}
              className={`p-6 rounded-xl shadow-md transition-all duration-300 hover:scale-105 ${
                darkMode ? "bg-gray-800" : "bg-white"
              }`}
            >
              <div className="text-blue-500 mb-3">{item.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 text-center">
        <div className="p-6 bg-blue-100 rounded-xl">
          <h2 className="text-2xl font-bold text-blue-700">500+</h2>
          <p className="text-sm">Happy Guests</p>
        </div>

        <div className="p-6 bg-green-100 rounded-xl">
          <h2 className="text-2xl font-bold text-green-700">100+</h2>
          <p className="text-sm">Rooms Available</p>
        </div>

        <div className="p-6 bg-purple-100 rounded-xl">
          <h2 className="text-2xl font-bold text-purple-700">4.8★</h2>
          <p className="text-sm">Average Rating</p>
        </div>
      </div>

      {/* Footer Note */}
      <p className="text-center text-xs text-gray-400 mt-12">
        © 2026 Hotel Management System. All rights reserved.
      </p>
    </div>
  );
};

export default AboutPage;
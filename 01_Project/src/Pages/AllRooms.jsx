import React from "react";
import AllRoomsData from "../Place/AllRoomsData";
import FiltersComponent from "../Place/FiltersComponent";

const AllRooms = () => {
  return (
    <div className="pt-28 md:pt-32 px-4 md:px-16 lg:px-24">
      
      {/* Heading */}
      <div className="mb-4">
        <h1 className="font-playfair text-4xl md:text-[40px]">
          Hotel Rooms
        </h1>
        <p className="text-sm md:text-base text-gray-500/70 mt-2 max-w-3xl">
          Take advantage of our limited-time offers and special packages to enhance your stay.
          and create unforgettable memories. 
        </p>
      </div>

      {/* Main Layout */}
      <div className="flex flex-col lg:flex-row gap-4">
        
        {/* ROOMS */}
        <div>
          <AllRoomsData />
        </div>

        {/* FILTERS */}
        <div className="w-full lg:w-60 order-1 lg:order-2">
          <FiltersComponent />
        </div>

      </div>
    </div>
  );
};

export default AllRooms;
import React from "react";
import { FaCalendarDays } from "react-icons/fa6";
import { IoSearchSharp } from "react-icons/io5";
import { cities } from "../data/cities";

const Form = () => {
  return (
    <form className="bg-white text-gray-500 rounded-lg px-6 py-4 mt-8 flex flex-col md:flex-row max-md:items-start gap-4 max-md:mx-auto">
      <div>
        <div className="flex items-center gap-2">
          <FaCalendarDays className="h-4 text-lg" />
          <label htmlFor="destinationInput">Destination</label>
        </div>
        <input
          list="destinations"
          id="destinationInput"
          type="text"
          className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
          placeholder="Type here"
          required
        />

        <datalist id="destinations">
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </datalist>
      </div>

      <div>
        <div className="flex items-center gap-2">
          <FaCalendarDays className="h-4 text-lg" />

          <label htmlFor="checkIn">Check in</label>
        </div>
        <input
          id="checkIn"
          type="date"
          className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
        />
      </div>

      <div>
        <div className="flex items-center gap-2">
          <FaCalendarDays className="h-4 text-lg" />
          <label htmlFor="checkOut">Check out</label>
        </div>
        <input
          id="checkOut"
          type="date"
          className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
        />
      </div>

      <div className="flex md:flex-col max-md:gap-2 max-md:items-center">
        <label htmlFor="guests">Guests</label>
        <input
          min={1}
          max={4}
          id="guests"
          type="number"
          className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none  max-w-16"
          placeholder="0"
        />
      </div>

      <button className="flex items-center justify-center gap-1 rounded-md bg-black py-3 px-4 text-white my-auto cursor-pointer max-md:w-full max-md:py-1">
        <IoSearchSharp className="h-7 text-lg"/>
        <span>Search</span>
      </button>
    </form>
  );
};
export default Form;

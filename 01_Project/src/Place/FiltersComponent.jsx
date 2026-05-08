import React, { useState } from "react";

/* ---------------- CHECKBOX ---------------- */
const CheckBox = ({ label, selected = false, onChange = () => {} }) => {
  return (
    <label className="flex gap-3 items-center cursor-pointer mt-2 text-sm">
      <input
        type="checkbox"
        checked={selected}
        onChange={(e) => onChange(e.target.checked, label)}
      />
      <span className="font-light select-none">{label}</span>
    </label>
  );
};

/* ---------------- RADIO BUTTON ---------------- */
const RadioButton = ({ label, selected = false, onChange = () => {} }) => {
  return (
    <label className="flex gap-3 items-center cursor-pointer mt-2 text-sm">
      <input
        type="radio"
        name="sortOption"
        checked={selected}
        onChange={() => onChange(label)}
      />
      <span className="font-light select-none">{label}</span>
    </label>
  );
};

/* ---------------- FILTER COMPONENT ---------------- */
const FiltersComponent = () => {
  const [openFilters, setOpenFilters] = useState(true);
  const [selectedRooms, setSelectedRooms] = useState([]);
  const [selectedPrices, setSelectedPrices] = useState([]);
  const [selectedSort, setSelectedSort] = useState("");

  const roomTypes = ["Single Bed", "Double Bed", "Luxury Room", "Family Suite"];

  const priceRanges = [
    "0 to 500",
    "500 to 1000",
    "1000 to 2000",
    "2000 to 3000",
  ];

  const sortOptions = [
    "Price Low to High",
    "Price High to Low",
    "Newest First",
  ];

  /* ------------ HANDLE CHECKBOX ------------ */
  const handleCheckboxChange = (checked, value, type) => {
    if (type === "room") {
      setSelectedRooms((prev) =>
        checked ? [...prev, value] : prev.filter((item) => item !== value)
      );
    } else if (type === "price") {
      setSelectedPrices((prev) =>
        checked ? [...prev, value] : prev.filter((item) => item !== value)
      );
    }
  };

  /* ------------ CLEAR FILTERS ------------ */
  const handleClear = () => {
    setSelectedRooms([]);
    setSelectedPrices([]);
    setSelectedSort("");
  };

  return (
    <div className="bg-white w-full lg:w-80 border border-gray-300 text-gray-600 rounded-md">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-gray-300">
        <p className="text-base font-semibold text-gray-800">FILTERS</p>

        <div className="text-xs cursor-pointer flex gap-3">
          <span
            onClick={() => setOpenFilters(!openFilters)}
            className="lg:hidden"
          >
            {openFilters ? "HIDE" : "SHOW"}
          </span>

          <span
            onClick={handleClear}
            className="hidden lg:block hover:text-black"
          >
            CLEAR
          </span>
        </div>
      </div>

      {/* Body */}
      <div
        className={`${
          openFilters ? "h-auto" : "h-0 lg:h-auto"
        } overflow-hidden transition-all duration-500`}
      >
        {/* Popular Filters */}
        <div className="px-5 pt-5">
          <p className="font-medium text-gray-800 pb-2">Popular Filters</p>

          {roomTypes.map((room, index) => (
            <CheckBox
              key={index}
              label={room}
              selected={selectedRooms.includes(room)}
              onChange={(checked) =>
                handleCheckboxChange(checked, room, "room")
              }
            />
          ))}
        </div>

        {/* Price Range */}
        <div className="px-5 pt-5">
          <p className="font-medium text-gray-800 pb-2">
            Price Range (₹)
          </p>

          {priceRanges.map((range, index) => {
            const value = `₹ ${range}`;
            return (
              <CheckBox
                key={index}
                label={value}
                selected={selectedPrices.includes(value)}
                onChange={(checked) =>
                  handleCheckboxChange(checked, value, "price")
                }
              />
            );
          })}
        </div>

        {/* Sort By */}
        <div className="px-5 py-5">
          <p className="font-medium text-gray-800 pb-2">Sort By</p>

          {sortOptions.map((option, index) => (
            <RadioButton
              key={index}
              label={option}
              selected={selectedSort === option}
              onChange={(value) => setSelectedSort(value)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FiltersComponent;
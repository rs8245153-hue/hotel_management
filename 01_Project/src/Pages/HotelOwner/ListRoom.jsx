import React, { useState } from "react";
import Title from "../../Components/Title";
import { dashboardDummyData } from "../../data/dashboardData";
import { exclusiveOffers } from "../../Place/roomData";
import { MdDelete } from "react-icons/md";

const ListRoom = () => {
  const [rooms, setRooms] = useState(dashboardDummyData);

  // Delete Room
  const handleDelete = (id) => {
    const filteredRooms = rooms.filter((room) => room.id !== id);
    setRooms(filteredRooms);
  };

  // If rooms empty show 4 exclusive rooms
  const displayRooms = rooms.length > 0 ? rooms : exclusiveOffers.slice(0, 4);

  return (
    <div className="p-6">
      <Title
        align="left"
        font="outfit"
        title="Room Listings"
        subtitle="View, edit, or manage all listed rooms. Keep the information up-to-date to provide the best experience for users."
      />

      <p className="text-gray-500 mt-8 mb-4 font-medium">All Rooms</p>

      <div className="overflow-x-auto bg-white shadow rounded-xl">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3">Image</th>
              <th className="px-4 py-3">Room Type</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Amenities</th>
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {displayRooms.map((room) => (
              <tr
                key={room.id}
                className="border-b hover:bg-gray-50 transition"
              >
                {/* Image */}
                <td className="px-4 py-3">
                  <img
                    src={room.image}
                    alt="room"
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                </td>

                {/* Room Type */}
                <td className="px-4 py-3 font-medium">{room.roomType}</td>

                {/* Price */}
                <td className="px-4 py-3">₹ {room.pricePerNight}</td>

                {/* Amenities */}
                <td className="px-4 py-3">
                  <div className="flex gap-3 flex-wrap">
                    {room.amenities?.map((item, index) => {
                      const Icon = item.icon; // get icon component
                      return (
                        <span
                          key={index}
                          className="flex items-center gap-1 text-blue-400 bg-blue-50 px-1.5 py-0.5 rounded text-xs"
                        >
                          <Icon size={16} />
                          {item.label}
                        </span>
                      );
                    })}
                  </div>
                </td>
                {/* Delete */}
                <td className="px-4 py-3 text-center">
                  <button
                    onClick={() => handleDelete(room.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <MdDelete size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListRoom;

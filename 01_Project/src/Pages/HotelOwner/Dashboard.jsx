import React from "react";
import Title from "../../Components/Title";
import { TbBrandBooking } from "react-icons/tb";
import { AiOutlineDollarCircle } from "react-icons/ai";
import { FiHome } from "react-icons/fi";
import { dashboardDummyData } from "../../data/dashboardData";

const iconMap = {
  TbBrandBooking: TbBrandBooking,
  AiOutlineDollarCircle: AiOutlineDollarCircle,
  FiHome: FiHome,
};

const Dashboard = () => {
  const dashboardData = dashboardDummyData;

  return (
    <div>
      <br />
      <Title
        align="left"
        font="outfit"
        title="Dashboard"
        subtitle="Welcome to your hotel management dashboard! Track bookings, manage rooms, and monitor performance
        easily."
      />

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-8">
        {dashboardData.stats.map((item) => {
          const Icon = iconMap[item.iconName] || TbBrandBooking;
          return (
            <div
              key={item.id}
              className={`flex items-center gap-4 p-5 rounded-xl ${item.bg} shadow-md hover:shadow-lg transition-all duration-300`}
            >
              <Icon className="h-10 w-10 text-blue-500" />
              <div>
                <p className={`text-lg font-semibold ${item.textColor}`}>
                  {item.title}
                </p>
                <p className="text-gray-500 text-base">{item.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bookings */}
      <h2 className="text-xl text-blue-950/70 font-medium mb-5">
        Recent Bookings
      </h2>

      <div className="w-full max-w-4xl border border-gray-300 rounded-lg overflow-hidden">
        <div className="max-h-80 overflow-y-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100 sticky top-0 z-10">
              <tr>
                <th className="py-3 px-4">Guest Name</th>
                <th className="py-3 px-4 max-sm:hidden">Room Type</th>
                <th className="py-3 px-4 text-center">Total</th>
                <th className="py-3 px-4 text-center">Status</th>
              </tr>
            </thead>

            <tbody className="text-sm">
              {dashboardData.bookings.length > 0 ? (
                dashboardData.bookings.map((item) => (
                  <tr key={item.id}>
                    <td className="py-3 px-4 border-t">
                      {item.user.username}
                    </td>

                    <td className="py-3 px-4 border-t max-sm:hidden">
                      {item.room.roomType}
                    </td>

                    <td className="py-3 px-4 border-t text-center">
                      ₹ {item.totalPrice}
                    </td>

                    <td className="py-3 px-4 border-t text-center">
                      <span
                        className={`py-1 px-3 text-xs rounded-full 
                        ${
                          item.isPaid
                            ? "bg-green-200 text-green-700"
                            : "bg-yellow-200 text-yellow-700"
                        }`}
                      >
                        {item.isPaid ? "Completed" : "Pending"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="text-center py-6 text-gray-500"
                  >
                    No bookings found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
import React from "react";
import { MdDashboard } from "react-icons/md";
import { MdOutlineAddToPhotos } from "react-icons/md";
import { FaClipboardList } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const SideBar = () => {
  const sidebarLinks = [
    {
      name: "Dashboard",
      path: "/owner",
      icon: <MdDashboard className="text-2xl text-blue-500" />,
    },
    {
      name: "Add Room",
      path: "/owner/add-room",
      icon: <MdOutlineAddToPhotos className="text-2xl text-blue-500" />,
    },
    {
      name: "List Room",
      path: "/owner/list-room",
      icon: <FaClipboardList className="text-2xl text-blue-500" />,
    },
  ];
  return (
    <div className="md:w-64 w-16 border-r h-full text-base border-gray-300 pt-13 flex flex-col transition-all duration-300">
      {sidebarLinks.map((item, index) => (
        <NavLink
          to={item.path}
          key={index}
          end = {item.path === "/owner"}
          className={({ isActive }) => `
                  flex items-center py-3 px-4 md:px-8 gap-3
                ${
                  isActive
                     ? "border-r-4 md:border-r-[6px] bg-blue-600/10 border-blue-600 text-blue-600"
                     : "hover:bg-gray-100/90 border-white text-gray-700"
                }
            `}
        >
          {item.icon}
          <p className="md:block hidden text-center">{item.name}</p>
        </NavLink>
      ))}
    </div>
  );
};

export default SideBar;

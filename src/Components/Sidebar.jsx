import React from "react";
import { FaRegUserCircle } from "react-icons/fa";
import { ImNewspaper } from "react-icons/im";
import { IoSettingsOutline } from "react-icons/io5";
import { LuFlag } from "react-icons/lu";
import {
  MdHistory,
  MdOutlineFeedback,
  MdOutlineHelpOutline,
  MdOutlineSubscriptions,
} from "react-icons/md";
import { SiYoutubegaming, SiYoutubeshorts } from "react-icons/si";
import { SlHome } from "react-icons/sl";
import { NavLink } from "react-router-dom";
import { Tooltip } from "react-tooltip";

const links = [
  {
    name: "Home",
    icon: <SlHome size={26} />,
    path: "/home",
  },
  {
    name: "Shorts",
    icon: <SiYoutubeshorts size={28} />,
    path: "/shorts",
  },
  {
    name: "Subscriptions",
    icon: <MdOutlineSubscriptions size={28} />,
    path: "/subscriptions",
  },
  {
    name: "Gaming",
    icon: <SiYoutubegaming size={28} />,
    path: "/gaming",
  },
  {
    name: "News",
    icon: <ImNewspaper size={28} />,
    path: "/news",
  },
  {
    name: "History",
    icon: <MdHistory size={28} />,
    path: "/history",
  },
];

const moreOption = [
  {
    name: "Settings",
    icon: <IoSettingsOutline size={26} />,
  },
  {
    name: "Report history",
    icon: <LuFlag size={26} />,
  },
  {
    name: "Help",
    icon: <MdOutlineHelpOutline size={26} />,
  },
  {
    name: "Send feedback",
    icon: <MdOutlineFeedback size={26} />,
  },
];

const Sidebar = ({ sidebarShow }) => {
  return (
    <div
      className={` ${
        sidebarShow ? "w-20 " : "w-65"
      }  h-screen overflow-y-auto mt-1   overflow-x-hidden transition-all duration-300`}
    >
      <ul className="p-2 ">
        {links.map((link, i) => (
          <li key={i}>
            <NavLink
              className={({ isActive }) =>
                ` ${
                  isActive ? "bg-gray-200" : "hover:bg-gray-200"
                } flex items-center gap-6 px-4 py-3  font-medium transition-all duration-300 rounded-xl cursor-pointer `
              }
              to={link.path}
            >
              <button
                data-tooltip-id="my-tooltip"
                data-tooltip-content={link.name}
                className="cursor-pointer"
              >
                {link.icon}
              </button>
              {!sidebarShow && (
                <span className="text-gray-700">{link.name}</span>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
      {!sidebarShow && (
        <>
          <div className="border border-gray-300"></div>
          <div className="mt-2 p-4 w-60">
            <p>Sign in to like videos, comment, and subscribe.</p>
            <button className="flex items-center mt-2 gap-2 border border-gray-300 px-3 py-1.5 text-blue-500 font-semibold rounded-3xl cursor-pointer hover:border-white hover:bg-blue-100">
              <FaRegUserCircle size={30} />
              Sign In
            </button>
          </div>
          <div className="border border-gray-300"></div>

          <ul className="p-2">
            {moreOption.map((opt, index) => (
              <li
                key={index}
                className="flex items-center  gap-6 px-4 py-2 mb-1 font-medium  rounded-xl cursor-pointer hover:bg-gray-200 transition-all duration-300"
              >
                {opt.icon}
                {opt.name}
              </li>
            ))}
          </ul>
          <div className="border border-gray-300"></div>
          <div className="mt-2 mb-20 p-4 w-60 font-semibold">
            <p className="text-gray-700   text-justify">
              About Press Copyright Contact us Creators Advertise Developers
            </p>
            <br />
            <p className="my-1.5 text-gray-700 ">
              Terms Privacy Policy & Safety How YouTube works Test new features
            </p>
            <p className="text-gray-400 hover:text-black">© 2026 Google LLC</p>
          </div>
        </>
      )}
      <Tooltip id="my-tooltip" />
    </div>
  );
};

export default Sidebar;

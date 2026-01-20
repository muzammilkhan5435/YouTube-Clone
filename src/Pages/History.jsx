import React, { useState } from "react";
import { FaRegUserCircle } from "react-icons/fa";
import { LuPause } from "react-icons/lu";
import { MdHistory, MdOutlineSlowMotionVideo } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useAppContext } from "../Context/AppContext";

const History = ({ sidebarShow }) => {
  const { toggleWatchHistory, watchHistory ,searchHistory ,toggleSearchHistory } = useAppContext();

  return (
    <div className=" p-4">
      <div className="sm:flex  text-center">
        <div className="grid grid-cols-1 ">
          <div
            className={`  ${
              !sidebarShow
                ? "sm:mt-40 sm:mx-70 "
                : " sm:mt-40 sm:mx-120 sm:w-130  "
            }   `}
          >
            <button className="mb-6">
              <MdHistory size={120} />
            </button>
            <h1 className="font-medium text-2xl mb-6">
              Keep track of what you watch
            </h1>
            <p className="mb-6">
              Watch history isn't viewable when signedout.{" "}
              <span className="text-blue-600 cursor-pointer">Learn more</span>
            </p>
            <div className="flex justify-center mt-2">
              <button className="flex items-center  gap-2 border border-gray-300 px-3 py-1.5 text-blue-500 font-semibold rounded-3xl cursor-pointer hover:border-white hover:bg-blue-100">
                <FaRegUserCircle size={30} />
                Sign In
              </button>
            </div>
          </div>
        </div>

        <div
          className={`${
            !sidebarShow ? "mt-10 sm:mt-0 " : "  sm:w-136 mt-10 sm:mt-0"
          } `}
        >
          <button className="flex items-center  gap-2 mb-4 text-xl hover:bg-gray-200 p-2 rounded-2xl cursor-pointer font-medium">
            <RiDeleteBin6Line />
            Clear all watch history
          </button>
          <button
            onClick={toggleWatchHistory}
            className="flex items-center  gap-2 mb-4 text-xl hover:bg-gray-200 p-2 rounded-2xl cursor-pointer font-medium"
          >
            {!watchHistory ? (
              <span className="flex items-center  gap-2">
                <LuPause   />
                Pause watch history
              </span>
            ) : (
              <span className="flex items-center  gap-2">
                <MdOutlineSlowMotionVideo className="  text-white bg-black rounded-2xl " /> Resume watch history
              </span>
            )}
          </button>
          <button className="flex items-center  gap-2 mb-4 text-xl hover:bg-gray-200 p-2 rounded-2xl cursor-pointer font-medium">
            <RiDeleteBin6Line />
            Clear all search history
          </button>
          <button onClick={toggleSearchHistory} className="flex items-center  gap-2 mb-4 text-xl hover:bg-gray-200 p-2 rounded-2xl cursor-pointer font-medium">
            {!searchHistory ? (
              <span className="flex items-center  gap-2">
                <LuPause   />
                Pause search history
              </span>
            ) : (
              <span className="flex items-center  gap-2">
                <MdOutlineSlowMotionVideo className="  text-white bg-black rounded-2xl " /> Resume search history
              </span>
            )}
           
          </button>
        </div>
      </div>
    </div>
  );
};

export default History;

import React from "react";
import { useLocation, useParams } from "react-router-dom";
import { HomeData } from "../Services/youtubeApi";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { SlDislike, SlLike } from "react-icons/sl";
import { PiShareFat } from "react-icons/pi";
import { TfiDownload } from "react-icons/tfi";
import { CiSaveDown2 } from "react-icons/ci";
import { BsThreeDots } from "react-icons/bs";

const WatchVideo = () => {
  const { id } = useParams();
  const { state } = useLocation();
  return (
    <div className="lg:flex">
      <div className="lg:flex-1 p-2">
        <iframe
          className=" rounded-2xl w-full h-90 lg:h-120"
          src={`https://www.youtube.com/embed/${id}`}
          allowFullScreen
        />
        <h1 className="font-bold text-xl mt-2">{state?.title}</h1>
        <div className="lg:flex  justify-between items-center">
          <div className="flex  gap-3 mt-2 items-center">
            <div>
              <img
                src={state?.logo}
                className="w-10 h-10 rounded-full border-2 border-gray-400 cursor-pointer"
                alt={state?.channel}
              />
            </div>
            <div>
              <p className="font-medium   flex items-center gap-2 cursor-pointer">
                {state?.channel}
                <button className="text-gray-500">
                  <IoIosCheckmarkCircle />
                </button>
              </p>
              <p className="text-gray-500 text-sm font-medium cursor-pointer">
                {state?.subscribe} subscribers
              </p>
            </div>
            <button className="rounded-3xl bg-gray-800 ml-4 hover:bg-black text-white px-3.5 py-2 cursor-pointer">
              Subscribe
            </button>
          </div>
          <div className="flex gap-2 mt-4 lg:mt-0">
            <div className="flex ">
              <button className="flex items-center px-1.5 lg:px-2.5 gap-2 rounded-2xl rounded-r bg-[#f2f2f2] cursor-pointer hover:bg-gray-200 font-medium">
                <SlLike size={20} />
               {state?.like}
              </button>
              <button className="px-2 lg:px-4.5 py-2  border-l border-gray-500 rounded-2xl rounded-l bg-[#f2f2f2] cursor-pointer hover:bg-gray-200">
                <SlDislike size={20} />
              </button>
            </div>
            <button className="flex items-center gap-2 px-1.5 lg:px-2.5 py-2 rounded-3xl font-medium bg-[#f2f2f2] cursor-pointer hover:bg-gray-200">
              <PiShareFat size={20} />
              Share
            </button>
            <button className="flex items-center gap-2 px-1.5 lg:px-2.5 py-2 rounded-3xl font-medium bg-[#f2f2f2] cursor-pointer hover:bg-gray-200">
              <TfiDownload size={20} />
              Download
            </button>
            <button className="flex items-center gap-2 px-1.5 lg:px-2.5 py-2 rounded-3xl font-medium bg-[#f2f2f2] cursor-pointer hover:bg-gray-200">
              <CiSaveDown2 size={20} />
              Saved
            </button>
            <button className="flex items-center gap-2 px-2.5 py-2 rounded-3xl font-medium bg-[#f2f2f2] cursor-pointer hover:bg-gray-200">
              <BsThreeDots />
            </button>
          </div>
        </div>
<div className="mt-4 bg-gray-100 p-2">
  <h1 className="font-medium ">{state?.views} • {state?.time}</h1>
  <div className="text-blue-700">
    #{state?.title} #{state?.channel}
  </div>
</div>
        <div className="mt-4">
          <h1 className="font-bold text-xl">Comments</h1>
          <textarea
            name=""
            placeholder="Add comments... "
            className="border-b   outline-0 p-2 border-gray-400 w-full rounded-xl"
            id=""
            cols="30"
          ></textarea>

          <div className="mb-8 mt-2 text-gray-400 text-xl text-center">
            No comment yet
          </div>
        </div>
      </div>
      <div>
        {HomeData.map((item) => (
          <div key={item.id} className="mb-1.5  w-80">
            <div className="hover:bg-gray-200 rounded-2xl p-2 cursor-pointer">
              <img
                src={item.thumbnail}
                className="w-100 rounded-2xl "
                alt={item.title}
              />
              <div>
                <div className="flex gap-2 mt-2">
                  <div>
                    <img
                      src={item.channelLogo}
                      className="w-8 border border-gray-400  rounded-3xl"
                      alt=""
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 text-sm flex items-center gap-1">
                      {item.channel}{" "}
                      <button>
                        <IoIosCheckmarkCircle />
                      </button>
                    </p>

                    <p className="text-gray-500 text-xs">
                      {item.views} • {item.time}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WatchVideo;

import React, { useEffect } from "react";
import { newsData } from "../assets/imges/data";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { useAppContext } from "../Context/AppContext";
import Loader from "../Components/Loader";

const News = () => {
const { loading ,loadNews ,news } = useAppContext();

useEffect(() => {
  loadNews();
}, []);

if (loading) return <Loader />;
  return (
    <div>
      <div className="grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3  ">
        {news.map((item) => (
          <div
            key={item.id}
            className="hover:bg-gray-100 w-110  flex flex-wrap items-center justify-center my-4  p-2 rounded-2xl cursor-pointer"
          >
            <div className="relative">
              <img
                src={item.thumbnailUrl}
                className="w-100  rounded-xl"
                alt=""
              />
              <span className="absolute right-4 bottom-4 text-white bg-gray-900 opacity-50 px-1 rounded-xs">
                {item.duration}
              </span>
            </div>
            <div className="flex gap-2 w-100 mt-2">
              <div className="">
                <img
                  src={item.channelLogo}
                  className="w-20 h-10 border border-gray-400 rounded-4xl mt-2    "
                  alt=""
                />
              </div>
              <div>
                <div className="flex justify-between ">
                  <div className="flex  ">
                    
                    <h1 className="font-medium">{item.title}</h1>
                  </div>
                  <button>
                    <HiOutlineDotsVertical size={20} />
                  </button>
                </div>
                <p className="font-medium text-gray-500 flex items-center gap-2">{item.author} <button><IoIosCheckmarkCircle /></button></p>
                <p className="font-medium text-gray-500">
                  {item.views}. {item.uploadTime}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;

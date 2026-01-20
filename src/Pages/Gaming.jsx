import React, { useEffect, useState } from "react";
import { SiYoutubegaming } from "react-icons/si";
import Loader from "../Components/Loader";
import { useAppContext } from "../Context/AppContext";

const Gaming = () => {
  const { loadGamings, loading, game } = useAppContext();

  useEffect(() => {
    loadGamings();
  }, []);

  if (loading) return <Loader />;
  return (
    <div className="p-4 mt-2">
      <h1 className="flex items-center gap-2 font-bold text-3xl">
        <SiYoutubegaming className="text-red-500" size={50} />
        Gaming
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
        {game.map((items) => (
          <div
            key={items.id}
            className="w-full bg-gray-50 m-2 border border-gray-300 p-2 rounded-xl "
          >
            <img
              src={items.image}
              className="h-50 w-100 rounded-2xl cursor-pointer"
              alt={items.name}
            />
            <h1 className="font-bold mt-2">{items.name}</h1>
            <p className="text-gray-600 ">
              <span className="font-bold"></span> {items.relesed}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gaming;

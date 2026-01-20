import React, { useEffect, useState } from "react";
import { CgSearch } from "react-icons/cg";
import { FaRegUserCircle } from "react-icons/fa";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { HiBars3 } from "react-icons/hi2";
import { MdOutlineKeyboardVoice } from "react-icons/md";
import "./custom.css";
import { Tooltip } from "react-tooltip";
import { getCategoryVideos } from "../Services/youtubeApi";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../Context/AppContext";

import { HiMiniLanguage } from "react-icons/hi2";
import { IoMoonOutline, IoSettingsOutline } from "react-icons/io5";
import { LuUserRoundCog } from "react-icons/lu";
import {
  MdOutlineFeedback,
  MdOutlineHelpOutline,
  MdOutlineKeyboard,
} from "react-icons/md";
import { PiBasketball } from "react-icons/pi";
import { RiShieldUserLine } from "react-icons/ri";

const headerthreedots = [
  {
    id: 1,
    name: "Your data in YouTube",
    icon: <RiShieldUserLine size={26} />,
  },
  {
    id: 2,
    name: "Appearence: Device theme",
    icon: <IoMoonOutline size={26} />,
  },
  {
    id: 3,
    name: "Display language: English",
    icon: <HiMiniLanguage size={26} />,
  },
  {
    id: 4,
    name: "Restricted Mode: Off",
    icon: <LuUserRoundCog size={26} />,
  },
  {
    id: 5,
    name: "Location: Pakistan",
    icon: <PiBasketball size={26} />,
  },
  {
    id: 6,
    name: "Keyboard shortcuts",
    icon: <MdOutlineKeyboard size={26} />,
  },
  {
    id: 7,
    name: "Settings",
    icon: <IoSettingsOutline size={26} />,
  },
  {
    id: 8,
    name: "Help",
    icon: <MdOutlineHelpOutline size={26} />,
  },
  {
    id: 9,
    name: "Send feedback",
    icon: <MdOutlineFeedback size={26} />,
  },
];

const Header = ({ click }) => {
  const { setResults,  toggledots, open, toggleVoice, voice } = useAppContext();

  const [mobileSearch, setMobileSearch] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!query.trim()) return;
    navigate("/home");
    const search = query.toLowerCase().trim();
    let results = [];

    switch (search) {
      case "cartoon":
      case "drama":
      case "news":
      case "shorts":  
      case "gaming":
        results = getCategoryVideos(search);
        setResults(results);
        break;

      default:
        const categories = ["cartoon", "drama", "news", "shorts", "gaming"];
        const allVideos = categories.flatMap((cat) => getCategoryVideos(cat));
        const filtered = allVideos.filter((video) =>
          video.title.toLowerCase().includes(search)
        );

        setResults(filtered);
        break;
    }
  };



  useEffect(() => {
    if (!query.trim()) return;
    handleSearch();
  }, [query]);
  return (
    <header className="flex  items-center justify-between px-4 py-2">
      {/*menu icon & logo  start*/}
      {!mobileSearch && (
        <div className="flex items-center gap-6">
          <button
            onClick={click}
            className="rounded-3xl hover:bg-gray-200  cursor-pointer p-1.5"
          >
            <HiBars3 size={28} />
          </button>
          <img
            onClick={() => navigate("/home")}
            src="../../../src/assets/imges/youtubelogo.webp "
            className="w-24 cursor-pointer"
            alt=""
            srcset=""
          />
        </div>
      )}
      {/*menu icon & logo  end*/}

      <div className="flex-1 flex  justify-center  gap-4">
        {mobileSearch ? (
          <div
            className={`${
              mobileSearch === false ? "hidden" : "flex"
            } w-full max-w-md`}
          >
            <input
              type="text"
              className="outline-0  font-medium w-150  px-4 py-2 border focus:shadow-xl/5  border-gray-400  rounded-l-3xl focus:border-blue-400 text-gray-700 "
              placeholder="Search"
            />
            <button
              onClick={() => setMobileSearch(false)}
              className="rounded-r-3xl border border-l-0 border-gray-400 bg-gray-100 hover:bg-gray-200 px-4  cursor-pointer"
            >
              ✕
            </button>
          </div>
        ) : (
          <div className={` md:flex  hidden    `}>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="outline-0  font-medium md:w-70  lg:w-140 xl:w-158 px-4 py-2.5 border focus:shadow-xl/5  border-gray-400  rounded-l-3xl focus:border-blue-400 text-gray-700 "
              placeholder="Search"
            />
            <button
              onClick={handleSearch}
              className="rounded-r-3xl border border-l-0 border-gray-400 bg-gray-100 hover:bg-gray-200 p-2.5  cursor-pointer"
            >
              <CgSearch size={24} />
            </button>
          </div>
        )}

        <button
          onClick={toggleVoice}
          data-tooltip-id="my-tooltip"
          data-tooltip-content="Search with your voice"
          className="rounded-3xl md:block hidden relative bg-gray-300  hover:bg-gray-300  cursor-pointer p-1.5"
        >
          <MdOutlineKeyboardVoice size={30} />
        </button>
        {/* Voice Modal */}
        {!voice && (
          <div className="fixed  inset-0 bg-gray-100      flex items-center justify-center z-50">
            <div className="bg-white shadow-lg w-160  px-6 py-8">
              <div className="text-end">
                <button
                  onClick={toggleVoice}
                  className="cursor-pointer text-3xl hover:bg-gray-200 rounded-3xl px-2  "
                >
                  X
                </button>
              </div>
              <h1 className="font-sans text-3xl mb-2 py-4">
                Search with your voice
              </h1>
              <p className="mb-45 font-medium text-gray-600  ">
                To search by voice, go to your browser settings and allow access
                to microphone
              </p>
              <div className="flex justify-center my-10">
                <button className="cursor-pointer ">
                  {" "}
                  <MdOutlineKeyboardVoice
                    size={70}
                    className="bg-gray-200 rounded-4xl "
                  />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center   gap-2 ">
        {!mobileSearch && (
          <>
            {/*  search, voice icon in mobile size start */}
            <button
              onClick={() => setMobileSearch(true)}
              data-tooltip-id="my-tooltip"
              data-tooltip-content="Search "
              className="rounded-3xl md:hidden block  hover:bg-gray-200 p-2  cursor-pointer"
            >
              <CgSearch size={28} />
            </button>

            <button
              data-tooltip-id="my-tooltip"
              data-tooltip-content="Search with your voice"
              className="rounded-3xl  md:hidden block hover:bg-gray-300  cursor-pointer p-1.5"
            >
              <MdOutlineKeyboardVoice size={30} />
            </button>

            {/*  search, voice icon in mobile size  end*/}

            {/* Desktop dot and user icons start*/}
            <div className="relative inline-block ">
              <button
                onClick={toggledots}
                className="cursor-pointer  "
                data-tooltip-id="my-tooltip"
                data-tooltip-content="Settings"
              >
                <HiOutlineDotsVertical size={28} />
              </button>
              {!open && (
                <div className="bg-white z-50 text-black h-auto not-only: shadow-xl/50 border-t border-gray-300 rounded-2xl absolute  right-0 w-80">
                  {headerthreedots.map((item) => (
                    <ul className="">
                      {item.id === 7 && (
                        <div className="w-80 border border-gray-300"></div>
                      )}
                      <li
                        key={item.id}
                        className={`${item.id === 1 ? "rounded-t-xl" : ""} ${
                          item.id === 9 ? "rounded-b-xl" : ""
                        } flex items-center gap-2 hover:text-gray-500 hover:bg-gray-200 transition-all duration-200 ease-in px-4 py-2.5 cursor-pointer`}
                      >
                        {item.icon} {item.name}
                      </li>
                      {item.id === 7 && (
                        <div className="w-80 border border-gray-300"></div>
                      )}
                    </ul>
                  ))}
                </div>
              )}
            </div>
            <div className="">
              <button className="flex items-center gap-2 border border-gray-300 px-3 py-1.5 text-blue-500 font-semibold rounded-3xl cursor-pointer hover:border-white hover:bg-blue-100">
                <FaRegUserCircle size={30} />
                Sign In
              </button>
            </div>
            {/* Desktop dot and user icons  end*/}
          </>
        )}
      </div>

      <Tooltip id="my-tooltip" />
    </header>
  );
};

export default Header;

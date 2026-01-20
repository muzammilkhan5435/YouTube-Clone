import { useEffect } from "react";
import { HomeData } from "../Services/youtubeApi";
import Loader from "../Components/Loader";
import { useNavigate } from "react-router-dom";
import SearchingYoutubeData from "./SearchingYoutubeData";
import { useAppContext } from "../Context/AppContext";
import { IoIosCheckmarkCircle } from "react-icons/io";

const Home = () => {
  const { results, setLoading, loading } = useAppContext();
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  if (loading) return <Loader />;

  return (
    <>
      {results.length === 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4 mt-2">
          {HomeData.map((homeitem) => (
            <div
              key={homeitem.id}
              className="cursor-pointer hover:bg-gray-200   p-4 rounded-2xl"
              onClick={() => navigate(`/watch/${homeitem.videoId}`,{ state:{
                title: homeitem.title,
                channel: homeitem.channel,
                logo: homeitem.channelLogo,
                views: homeitem.views,
                time: homeitem.time,
                subscribe: homeitem.subscribers,
                like: homeitem.likes,
             
              }})}
            >
              <div className="relative">
                <img
                  src={homeitem.thumbnail}
                  className="rounded-xl w-full"
                  alt={homeitem.title}
                />
                <span className="absolute right-4 bottom-4 text-white bg-gray-900 opacity-75 px-1 rounded-xs">
                  {homeitem.duration}
                </span>
              </div>

              <div className="flex gap-3 mt-3">
                <img
                  src={homeitem.channelLogo}
                  className="w-10 h-10 rounded-full border-2 border-gray-400"
                  alt={homeitem.channel}
                />

                <div>
                  <h3 className="font-semibold text-sm line-clamp-2">
                    {homeitem.title}
                  </h3>
                  <p className="text-gray-500 text-sm flex items-center gap-2">{homeitem.channel} <button><IoIosCheckmarkCircle/></button></p>
                  <p className="text-gray-500 text-xs">
                    {homeitem.views} • {homeitem.time}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-4 mt-6">
          {results.map((item) => (
            <SearchingYoutubeData key={item.id} item={item} />
          ))}
        </div>
      )}
    </>
  );
};

export default Home;

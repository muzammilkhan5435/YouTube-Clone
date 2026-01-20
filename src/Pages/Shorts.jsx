import { dummyvideos } from "../assets/imges/data";
import { SiYoutubeshorts } from "react-icons/si";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { useAppContext } from "../Context/AppContext";
import Loader from "../Components/Loader";
import { useEffect } from "react";

const Shorts = () => {
  const { loading, loadShort, short } = useAppContext();

  useEffect(() => {
    loadShort();
  }, []);

  if (loading) return <Loader />;
  return (
    <div className="mt-10">
      <h1 className="flex items-center font-bold text-3xl ml-4">
        <SiYoutubeshorts className="text-red-600" size={28} />
        Shorts
      </h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2.5   mt-10 px-4">
        {short.map((item) => (
          <div key={item.id} className="mb-4 w-64 h-full ">
            <img
              src={item.thumbnailUrl}
              className=" w-72 h-100 rounded-xl cursor-pointer"
              alt=""
              srcset=""
            />
            <div className="flex justify-between ">
              <h1 className="font-medium mt-2">
                {item.title} <br /> #{item.uploadTime}
              </h1>
              <button>
                <HiOutlineDotsVertical size={20} />
              </button>
            </div>
            <p className="font-semibold">views {item.views}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shorts;

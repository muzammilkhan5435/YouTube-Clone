import { createContext, useContext, useState } from "react";
import { fetchCharacters, fetchGaming } from "../Services/youtubeApi";
import { dummyvideos, newsData } from "../assets/imges/data";
// import { fetchPopularVideos, searchVideos } from "../Services/youtubeApi";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [characters, setCharacters] = useState([]);
  const [short, setShorts] = useState([]);
  const [game, setGame] = useState([]);
  const [news, setNews] = useState([]);
  const [watchHistory, setWatchHistory] = useState(false);
  const [searchHistory, setSearchHistory] = useState(false);
  const [open,setOpen] = useState(true);
  const [voice,setVoice] = useState(true)
  const [results, setResults] = useState([]);
//header 3 dot icon
const toggledots = () => {
  setOpen(!open);
};

//header voice icon
const toggleVoice = () => {
  setVoice(!voice);
};


  //history
  const toggleWatchHistory = () => {
    setWatchHistory(!watchHistory);
  };

  const toggleSearchHistory = () => {
    setSearchHistory(!searchHistory);
  };

  //shorts
  const loadShort = () => {
    setLoading(true);

    setTimeout(() => {
      setShorts([...dummyvideos]);
      setLoading(false);
    }, 1000);
  };

  //home
  const loadCharacters = async () => {
    setLoading(true);
    setTimeout(async () => {
      const data = await fetchCharacters();
      setCharacters(data);
      setLoading(false);
    }, 2000);
  };

  
  //news
  const loadNews = async () => {
    setLoading(true);

    setTimeout(() => {
      setNews([...newsData]);
      setLoading(false);
    }, 1000);
  };
  //gaming
  const loadGamings = async () => {
    setLoading(true);

    setTimeout(async () => {
      const data = await fetchGaming();
      setGame(data);
      setLoading(false);
    }, 2000);
  };

  // const search = async (query) => {
  //   setLoading(true);
  //   const data = await searchVideos(query);
  //   setVideos(data);
  //   setLoading(false);
  // };
  //   const loadPopularVideos = async () => {
  //     setLoading(true);
  //     const data = await fetchPopularVideos();
  //     setVideos(data);
  //     setLoading(false);
  //   };

  return (
    <AppContext.Provider
      value={{
        setLoading,
        loading,
        game,
        loadGamings,
        loadNews,
        news,
        characters,
        loadCharacters,
        loadShort,
        short,

        toggleWatchHistory,
        watchHistory,
        searchHistory ,toggleSearchHistory ,toggledots,open,toggleVoice,setVoice,voice,results,setResults
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
export const useAppContext = () => useContext(AppContext);

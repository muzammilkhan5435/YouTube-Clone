import React, { useState } from "react";
import Header from "./Components/Header";
import Sidebar from "./Components/Sidebar";
import { AppProvider } from "./Context/AppContext";
import { Route, Routes, BrowserRouter } from "react-router-dom";
import Home from "./Pages/Home";
import Shorts from "./Pages/Shorts";
import News from "./Pages/News";
import Gaming from "./Pages/Gaming";
import History from "./Pages/History";
import Subscription from "./Pages/Subscription";
import WatchVideo from "./Pages/WatchVideo";

const App = () => {
  const [sidebarShow, setSidebarShow] = useState(false);
  
  return (
    <AppProvider>
      <BrowserRouter>
      <div className="fixed top-0 left-0 w-full z-50 bg-white">
        <Header  click={() => setSidebarShow(!sidebarShow)} />
      </div>

        <div className="flex">
        <div className="fixed top-14 left-0  bg-white h-[calc(100vh-4rem)] z-40">

          <Sidebar sidebarShow={sidebarShow} />

        </div>

       

          <div className={` ${!sidebarShow ? "ml-64" : "ml-15" }  flex-1 mt-10  p-4 overflow-y-auto h-[calc(100vh-4rem)]`}>
            <Routes>
              <Route path="/home" element={<Home  />} />
              <Route path="/shorts" element={<Shorts />} />
              <Route path="/gaming" element={<Gaming />} />
              <Route path="/news" element={<News />} />
              <Route path="/history" element={<History  sidebarShow={sidebarShow}/>} />
              <Route path="/subscriptions" element={<Subscription sidebarShow={sidebarShow} />} />
              <Route path="/watch/:id" element={<WatchVideo />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;

import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Menu from "./components/Menu";
import Cards from "./components/Cards";
import Home from "./pages/Home";
import Player from "./pages/Player";

function App() {
  const [open, setopen] = useState(false);



  return (
  <BrowserRouter>
    <div className="flex flex-col w-screen h-screen overflow-x-hidden">
      <div className="fixed top-0 left-0 w-full z-50">
        <Header
          onclick={() => {
            setopen(!open);
          }}
        />
      </div>

      <div className="flex flex-row mt-[10vh]">
        <div className="fixed top-[10vh] left-0 z-40">
          <Menu close={open} />
        </div>

        
<Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/Player" element={<Player/>}/>
  
</Routes>
      </div>
    </div>
  </BrowserRouter>
  );
}

export default App;

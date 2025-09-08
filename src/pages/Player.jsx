import React, { useEffect, useState } from "react";
import Pvideo from "../components/Pvideo";
import Remaining from "../components/Remainingv";
import { useLocation } from "react-router-dom";

export default function Player() {
  const location = useLocation();
  const [player,setplayer]=useState(location.state.song.url)

  return (
    <div className="flex sm:flex-col flex-col md:flex-row lg:flex mt-1 ml-[10vw]">
      <Pvideo url={player} />

      <div className="flex flex-col gap-2 ml-0">
        {location.state.list.map((item) => (
          <Remaining
            key={item.id || item.url}
            thunbnail={item.thumbnail}
            url={item.url}
            title={item.title}
            onClick={ ()=>{
              setplayer(item.url)
            }
          
            }
            
          />
        ))}
      </div>
    </div>
  );
}

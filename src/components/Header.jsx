import youtube from "../assets/youtube.png";
import navbtn from "../assets/navbtn.png";
import search from "../assets/search.png";
import microphone  from "../assets/microphone.png";
import bell  from "../assets/bell.png";

import user  from "../assets/user.png";

export default function Header({onclick}) {
  return (
    <div className="flex flex-row w-[100vw] h-[10vh] justify-start bg-slate-600">
      <div className="flex flex-row w-[20%] justify-start items-center h-[100%]">
        <img
          src={navbtn}
          alt="Youtube"
          className="w-10 h-10  object-contain rounded-sm ml-2"
          onClick={onclick}
        />

        <img
          src={youtube}
          alt="Youtube"
          className="w-9 h-9 object-contain sm:h-10 rounded-sm ml-2"
        />
      </div>
      <div className="flex flex-row justify-center items-center w-[50%] h-[100%]">
        <div className="flex flex-row  h-[70%] sm:h-[60%] w-[60%]  border-[1px] border-cyan-50 border-separate rounded-xl">
          <input
            type="text"
            placeholder="Search"
            className="flex flex-row border-collapse ml-1 w-[80%]"
          />
          <div className="flex flex-row justify-end w-[20%] h-[100%]  ">
            <button
              type="button"
              className="flex flex-row justify-end w-[50%] rounded-r-xl bg-slate-400"
            >
              <img src={search} alt="Boder" />
            </button>
          </div>
          
        </div>
        <div className="flex flex-row justify-center items-center  w-[20%] h-[100%]">
            <img src={microphone} alt="microphone" className="w-9 h-9 sm:w-10 sm:h-10 object-contain " />
        </div>
      </div>
      <div className="flex flex-row justify-around items-center w-[30%] h-[100%]">
    <button type="button" className="text-[20px] bg-slate-100 w-26 h-[70%] rounded-[50%]">
        +  Create
    </button>
         <img src={bell} alt="microphone" className="w-9 h-9 sm:w-10 sm:h-10 object-contain " />
    
    <img src={user} alt="microphone" className="w-9 h-9 sm:w-10 sm:h-10 object-contain " />
    
      </div>
     
      
    </div>
  );
}

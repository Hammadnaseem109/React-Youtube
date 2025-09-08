import { useState, useEffect } from "react";
import Cards from "../components/Cards"; 
import { useNavigate, useNavigation } from "react-router-dom";

export default function Home() {
    const navi=useNavigate()
  const [list, setList] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/songs.json");
        if (res.ok) {
          const data = await res.json();
          setList(data);
        } else {
          alert("Server Problem");
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    })();
  }, []);

  
  const gotoplayer = (song,list) => {
    navi("/Player",{state :{song,list}})
  
  };

  return (
    <div
      className="flex-1 sm:ml-[15vw] md:ml-[15vw] lg:ml-[15vw]
                 mt-4 grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1
                 ml-[0vw] gap-4"
    >
      {list.map((item) => (
        <Cards
          key={item.id || item.url}
          thumbnail={item.thumbnail}
          title={item.title}
          vurl={item.url}
          onClick={() => gotoplayer(item,list)}
        />
      ))}
    </div>
  );
}

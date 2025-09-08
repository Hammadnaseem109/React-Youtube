import Pvideo from "./Pvideo";

export default function Remaining({ thunbnail, url, title , onClick}) {
  return (
    <div className="flex flex-row w-full rounded-md 
                    sm:h-[20vh] md:h-[18vh] lg:h-[15vh] 
                    items-start justify-start gap-1 cursor-pointer hover:bg-gray-100 p-1 " onClick={onClick }>

      <img
        className="w-[40%] h-full object-cover rounded-md"
        src={thunbnail}
        alt={title}
      />

      <div className="flex flex-col w-[55%] h-full justify-center">
        <p className="truncate font-medium text-sm">{title}</p>
        <p className="font-thin text-xs text-gray-600">T-Series</p>
      </div>

    </div>
  );
}

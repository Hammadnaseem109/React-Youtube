import home from "../assets/home.png";

export default function Menu({ close }) {
  return (
    <div
      className={`flex flex-col bg-white h-screen shadow-lg transition-all duration-300
        ${close
          ? "w-[30vw] sm:w-[18vw] md:w-[17vw] lg:w-[13vw]"  // open
          : "w-0 sm:w-0 overflow-hidden md:w-[10vw] lg:w-[8vw]"}            // closed
      `}
    >
      <ul className="flex flex-col gap-4 mt-5 overflow-hidden">
        {/* Home */}
        <li>
          <div
            className={`flex ${
              close
                ? "flex-row items-center justify-start gap-3 ml-3"
                : "flex-col items-center justify-center"
            }`}
          >
            <img
              src={home}
              alt="Home"
              className="h-6 w-6 transition-all duration-300"
            />
            { <p className="text-sm">Home</p>}
          </div>
        </li>

       
        <li>
          <div
            className={`flex ${
              close
                ? "flex-row items-center justify-start gap-3 ml-3"
                : "flex-col items-center justify-center"
            }`}
          >
            <img src={home} alt="Subs" className="h-6 w-6" />
            { <p className="text-sm">Subscriptions</p>}
          </div>
        </li>


        <li>
          <div
            className={`flex ${
              close
                ? "flex-row items-center justify-start gap-3 ml-3"
                : "flex-col items-center justify-center"
            }`}
          >
            <img src={home} alt="Library" className="h-6 w-6" />
            { <p className="text-sm txt">Library</p>}
          </div>
        </li>
      </ul>
    </div>
  );
}

export default function Pvideo({ url, tiltle }) {
  return(<div
    className="sm:w-[100vw] w-[100vw] md:w-[50vw] lg:w-[50vw]
    sm:h-[80vh] h-[80vh] md:h-[50-vh] lg:h-[100vh]
    flex flex-col"
  >
    <iframe
      src={url}
      frameborder="0"
      className="rounded-sm sm:w-[75%] w-[75%] md:w-[100%] lg:w-[100%]
    sm:h-[75%] h-[75%] md:h-[75%] lg:h-[75%] "
    ></iframe>
    <div
      className="flex flex-col sm:w-[75%] w-[75%] md:w-[50%] lg:w-[50%]
    sm:h-[25%] h-[25%] md:h-[25%] lg:h-[25%] "
    >
<p className="text-start font-mono">{tiltle}</p>
<p className="text-start font-mono">T-Series</p>

    </div>
  </div>
  )  
}

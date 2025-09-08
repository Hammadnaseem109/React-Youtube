export default function Cards({title , thumbnail, vurl,onClick}) {
    return <div className="bg-white shadow-md flex flex-col p-1 lg:w-[23vw] lg:h-[33vh] 
    md:w-[35vw] md:h-[40vh] sm:w-[80vw] sm:h-[45vh] rounded-sm"
   onClick={onClick} >
<div className="flex flex-col justify-center items-center w-[100%] h-[70%]">
    <img src={thumbnail} alt="Video"  className="w-[100%] h-[100%] rounded-sm"/>

</div>
<div className="flex flex-col justify-center items-start ml-2 gap-2">
    <p className="truncate w-[100%]"> {title}  </p>
    <p> T-Seriess </p>
    

</div>
    </div>
    
}
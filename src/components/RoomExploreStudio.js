import ExploreRoomCard from "./ui/ExploreRoomCard";
import rooms from "./data/rooms.json";
import { useRef } from "react";

function RoomExploreStudio() {
   const scrollRef = useRef(null);

   const scrollLeft = () => {
     if (scrollRef.current) scrollRef.current.scrollBy({ left: -400, behavior: 'smooth' });
   };

   const scrollRight = () => {
     if (scrollRef.current) scrollRef.current.scrollBy({ left: 400, behavior: 'smooth' });
   };

  const localStorageRooms = JSON.parse(localStorage.getItem('rooms')) || [];

  // console.log(localStorageRooms[0].image)

	return (
          <div className="grid grid-cols-1 md:grid-cols-10 gap-2 p-2 mt-4 mb-10 max-w-full">

          {/* Explore Room Side Card Start*/}
          	  <div className="grid grid-cols-1 md:col-span-3 p-5 place-items-center place-content-center rounded-lg bg-[#70908B]">
          	    <div className="grid grid-cols-1 gap-4 text-left rounded-lg bg-[#70908B]">

          	  	  <h1 className="font-playfair font-bold text-4xl text-white">Our Own Creation</h1>
          	  	  <h2 className="font-playfair font-medium text-xl text-white">Designed in our studio</h2>
          	  	  <div className="flex justify-between gap-3 items-center">
          	  	  	 <h1 className="text-white font-roboto font-bold">More</h1>
          	  	  	 <div className="w-[100px] border-black border">
          	  	  	 	 {/*<img src="./images/" alt="roller" className="w-full h-full object-contain"/>*/}
          	  	  	 </div>
          	  	  	 <div className="flex justify-between gap-2 items-center">
          	  	  	     <div className="cursor-pointer rounded-full bg-[#E0EFF6] aspect-[1/1] w-8 h-8 p-2">
            	  	  	 	 <img onClick={scrollLeft} src="./images/left-arrow.png" alt="left arrow" className="w-full h-full object-contain"/>
          	  	  	     </div>
          	  	  	     <div className="cursor-pointer rounded-full bg-[#F9D9DA] aspect-[1/1] w-8 h-8 p-2">
            	  	  	 	 <img onClick={scrollRight} src="./images/right-arrow.png" alt="right arrow" className="w-full h-full object-contain"/>
          	  	  	     </div>
          	  	  	 </div>
          	  	  </div>
          	    	
          	    </div>

          	  </div>
          {/* Explore Room Side Card End*/}

          {/* Explore Room Cards Start*/}
          	  <div ref={scrollRef} className="[&::-webkit-scrollbar-track]:bg-[#07484A]
                          [&::-webkit-scrollbar-thumb]:bg-[#70908B]
                          [&::-webkit-scrollbar-thumb]:h-1
                          [&::-webkit-scrollbar-thumb]:w-1
                          [&::-webkit-scrollbar]:w-1
                          dark:[&::-webkit-scrollbar-track]:bg-[#07484A]
                          dark:[&::-webkit-scrollbar-thumb]:bg-[#70908B]
                          dark:[&::-webkit-scrollbar-thumb]:h-[1px] flex flex-col md:flex-row md:flex-nowrap max-w-full gap-4 p-4 overflow-x-auto md:col-span-7">

               {rooms.map(room => 
                  <ExploreRoomCard productImage={room.image} bg={room.bg} isShowButton={room.isShowButton} />
               	)}

                 {localStorageRooms.map(room => 
                  <ExploreRoomCard bg={`url(${room.image})`} isShowButton={room.isShowButton} />
                )}

               </div>
          {/* Explore Room Cards End*/}
          </div>
		)
}

export default RoomExploreStudio;

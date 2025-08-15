import Header from "./Header";
import SubHeader from "./SubHeader";
import Image from "./Image";
import Button from "./Button";
import { useState } from "react";

function ExploreRoomCard({productImage, productAlt, bg, isShowButton  }) {
    const [ isShow, setIsShow ] = useState(false);

    function isShowHandler() {
       setIsShow(true) 
    }

    function isHideHandler() {
       setIsShow(false) 
    
    }
	return (
          <div onMouseEnter={isShowHandler} onMouseLeave={isHideHandler} className="flex flex-col bg-[#D9D9D9] justify-end items-center transition delay-100 duration-100 ease-in-out rounded-lg p-4 w-[20rem] h-[18rem] bg-center bg-cover bg-no-repeat" style={{backgroundImage: bg}}>
                {/*
                  {isShow && (
                      <Button name="Explore All Rooms" style="font-opensans bg-[#FFFFFF] text-black w-[140px] h-10 text-sm rounded-lg" />
                  	)
                  }*/}
                      <Button name="Explore All Rooms" style="font-opensans bg-[#FFFFFF] text-black w-[140px] h-10 text-sm rounded-lg" />
                
          </div>
		)
}


export default ExploreRoomCard;
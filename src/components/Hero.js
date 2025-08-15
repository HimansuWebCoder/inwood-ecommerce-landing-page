import Header from "./ui/Header";
import SubHeader from "./ui/SubHeader";
import Button from "./ui/Button";
import images from "./data/images.json";
import { useState, useEffect } from "react";

function Hero() {
    const [ index, setIndex ] = useState(0);

    function forwardImgShow() {
    	if (index < images.length-1) {
    	   setIndex(index + 1);
        } else {
        	setIndex(0)
        }
    }

    // useEffect(() => {
    // 	setInterval(() => {
    //      forwardImgShow()
    // 	}, 3000)
    // }, [])

        useEffect(() => {
      const interval = setInterval(() => {
        setIndex((prevIndex) => {
          if (prevIndex < images.length - 1) {
            return prevIndex + 1;
          } else {
            return 0;
          }
        });
      }, 3000);
      
      return () => clearInterval(interval);
    }, []);

    let img = images[index]

	return (
		 <div className="grid grid-cols-1 md:grid-cols-5 p-8 h-[38rem] text-center md:text-left md:p-20 bg-[#C4C4C4] bg-center bg-no-repeat bg-cover " style={{backgroundImage: `url(${img.image})`}}>
		 	 <div className="flex flex-col gap-10 md:col-span-2 md:place-items-start place-items-center">
		 	 	<h1 className="font-playfair font-bold leading-snug text-5xl text-[#07484A]">Exclusive Deals of Furniture Collection</h1>
		 	 	<h2 className="font-opensans text-xl text-[#07484A]">Explore different categories. Find the best deals.</h2>
		 	 	<button className="font-opensans rounded-lg p-2 md:p-4 w-[170px] h-fit text-white font-bold bg-[#70908B]">Shop Now</button>
		 	 </div>
		 </div>
		)
}

export default Hero;
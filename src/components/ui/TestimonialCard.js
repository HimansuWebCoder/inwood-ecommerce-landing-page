import Button from "./Button";
import Icon from "./Icon";
import testimonials from "../data/testimonials.json";
import { useState, useEffect } from "react";

function TestimonialCard({ feedback, reviewer, profession }) {

	const [ index, setIndex ] = useState(0);

	function nextTestimonial() {
		if (index < testimonials.length-1) {
			setIndex(index + 1);
		} else {
			setIndex(0)
		}
	}

	 useEffect(() => {
      const interval = setInterval(() => {
        setIndex((prevIndex) => {
          if (prevIndex < testimonials.length - 1) {
            return prevIndex + 1;
          } else {
            return 0;
          }
        });
      }, 3000);
      
      return () => clearInterval(interval);
    }, []);


	function prevTestimonial() {
		if (index > 0) {
			setIndex(index - 1);
		} else {
			setIndex(testimonials.length-1)
		}
	}

	let testimonialData = testimonials[index];
	
	return (
         <div className="grid grid-cols-1 md:grid-cols-8 gap-8 md:h-[18rem] relative ">
         	 <div className="md:col-span-2 rounded-lg md:aspect-auto aspect-[1/1] bg-cover bg-center bg-no-repeat" style={{backgroundImage: `url(${testimonialData.img})`}}></div>	
         	 
         	 <div className="md:col-span-6 grid grid-cols-1 gap-8 p-8">
         	 	 <h1 className="font-opensans text-3xl text-[#07484A]">"{testimonialData.feedback}"</h1>
         	 	 <div className="">
            	 	 <h2 className="font-roboto font-bold text-[#07484A]">{testimonialData.reviewer}</h2>
            	 	 <h2 className="font-roboto text-[#07484A]">{testimonialData.profession}</h2>
         	 	 </div>
         	 </div>

	         	 <div className="absolute w-20 h-20 top-[-2rem] left-[-2rem]">
	         	 	 <img src="./images/quote.png" alt="quote" className="w-full h-full object-contain" />
	         	 </div>
	         	 
	         	 <div className="flex flex-col md:block hidden absolute right-0 bottom-20 justify-between items-center gap-4">
			  	  	  <div onClick={prevTestimonial} className="w-8 p-2 h-8 aspect-[1/1]  rounded-full bg-[#E0EFF6]">
			  	  	  	  <img className="w-full h-full object-contain" src="./images/left-arrow.png" alt="left arrow" />
			  	  	  </div>
			  	  	  <div onClick={nextTestimonial} className="w-8 p-2 h-8 aspect-[1/1] rounded-full bg-[#F9D9DA]">
			  	  	  	  <img className="w-full h-full object-contain" src="./images/right-arrow.png" alt="right arrow" />
			  	  	  </div>
		  	  	 </div>

		  	  	 <div className="flex justify-around absolute right-0 bottom-0 items-center w-fit gap-3">
	    	 				<Button name="See all review" style="col-span-7 font-opensans text-md text-[#07484A] rounded-lg" />
    		 			    <Icon 
    		 			    icon="./images/right-arrow.png" 
    		 			    alt="right arrow icon" 
    		 			    iconContainerStyle="w-4 h-4" 
    		 			    style="col-span-1 w-full h-full object-contain" />
		 			   </div>
	         	 
         </div>
		)
}

export default TestimonialCard;

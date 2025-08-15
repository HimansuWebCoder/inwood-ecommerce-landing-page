import Header from "./ui/Header";
import SubHeader from "./ui/SubHeader";
// import Button from "./ui/Button";
import Icon from "./ui/Icon";
// import Image from "./ui/Image";
import Star from "./ui/Star";
import ProductCard from "./ui/ProductCard";
import products from "./data/products.json"
import { useRef, useState } from "react";

import { Button, Image, InputNumber } from 'antd';

function SpecialPackage() {
	const [visible, setVisible] = useState(false);
	const scrollRef = useRef(null);

	const scrollTop = () => {
	  if (scrollRef.current) scrollRef.current.scrollBy({ top: -400, behavior: 'smooth' });
	};

	const scrollBottom = () => {
	  if (scrollRef.current) scrollRef.current.scrollBy({ top: 400, behavior: 'smooth' });
	};

	const localStoragePackages = JSON.parse(localStorage.getItem('packages')) || [];

	console.log(localStoragePackages)

	return (
          <div className="grid gap-10 p-4 md:p-14">
          	  <div className="text-center">
          	  	 <Header name="Special Package" style="font-playfair text-4xl text-[#07484A] font-bold" />
          	  </div>
          	  
          	  <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
          	  	  <div className="flex flex-col gap-4">
          	  	  	  <div className="aspect-[3/2] md:h-[540px] rounded-lg relative bg-cover bg-no-repeat bg-center" style={{ backgroundImage: `url("/images/larkin-wood.webp")` }}>
          	  	  	  	 {/*<img src="./images/chair1.png" alt="chai" className="w-full h-full object-contain" />*/}
          	  	  	     <div className="absolute bottom-0 right-0 bg-[#07484A] w-10 h-10 flex justify-center items-center rounded-xl">
          	  	  	     	 <img 
          	  	  	     	  src="./images/zoomout-icon.png" 
          	  	  	     	  alt="zoom icon"
                              className="w-5 h-5 object-contain"
          	  	  	     	   />
          	  	  	     </div>
          	  	  	  </div>

          	  	  	  <div className="h-[40%] basis-2 flex justify-between items-center">
	          	  	  	  <Header name="Larkin Wood Full Set" style="text-[#07484A] text-xl md:text-2xl font-opensans" />
	          	  	  	  <div className="flex justify-around items-center w-fit gap-1 p-1 md:p-4 bg-[#70908B] rounded-lg">
	          	  	  	        <button className="font-opensans text-lg text-white rounded-lg">Add to cart</button>
	    		 			    <Icon 
	    		 			    icon="./images/cart-icon-white.png" 
	    		 			    alt="right arrow icon" 
	    		 			    iconContainerStyle="w-6 h-6" 
	    		 			    style="col-span-1 w-full h-full object-contain" />
			 			   </div>	
          	  	  	  </div>

          	  	  	  <Star />
          	  	  	  <SubHeader name="$729.99" style="text-[#07484A] font-bold font-opensans" />
          	  	  </div>
          	  	  <div className="">
          	  	  	  <div className="grid gap-4 relative">
          	  	  	  	 <Header name="Description" style="font-opensans font-bold text-[#07484A] text-lg" />
          	  	  	  	 <SubHeader 
          	  	  	  	 name="Cast Aluminum Outdoor Chaise 
          	  	  	  	 Lounge As an elegant and classic touch to your outdoor space,
          	  	  	  	 this cast Aluminum Chaise Lounge combines the appearance, 
          	  	  	  	 function and quality all together, offering you with the best experience." 
          	  	  	  	 style="font-opensans text-[#07484A]" />

	          	  	  	  <div>
	          	  	  	  	  <div>
	          	  	  	  	  	  <select>
	          	  	  	  	  	  	   <option value="" className="font-bold font-opensans">See More</option>
	          	  	  	  	  	  </select>
	          	  	  	  	  </div>
	          	  	  	  </div>

          	  	  	  <div className="grid grid-cols-1 md:grid-cols-8 gap-4">
          	  	  	  	  <div className="h-[12rem] md:col-span-3  rounded-lg bg-cover bg-no-repeat bg-center" style={{ backgroundImage: `url("/images/living-place.jpg")` }}></div>
          	  	  	  	  <div className="grid grid-cols-1 md:col-span-5 relative rounded-lg bg-[#E0F6F1] p-4">
          	  	  	  	      <div className="flex justify-between items-center">
             	  	  	  	  	  <h1 className="font-medium font-opensans text-[#07484A]">Living Room Family Set</h1>
             	  	  	  	  	  <h2 className="font-bold font-opensans text-[#07484A]">$229.99</h2>
          	  	  	  	      </div>
          	  	  	  	      <div>⭐⭐⭐⭐⭐</div>
          	  	  	  	      <div className="font-normal hover:underline font-opensans text-[#07484A]">See Details</div>
          	  	  	  	        <div className="absolute bottom-0 md:bottom-10 right-0 bg-[#07484A] w-10 h-8 flex justify-center items-center rounded-xl">
	          	  	  	     	 <img 
	          	  	  	     	  src="./images/zoomin-icon.png" 
	          	  	  	     	  alt="zoom icon"
	                              className="w-5 h-5 object-contain"
	          	  	  	     	   />
          	  	  	            </div>
          	  	  	  	  </div>
          	  	  	  </div>

          	  	  	  <div ref={scrollRef} className="grid grid-cols-12 gap-2  overflow-auto h-[20rem] 
          	  	  	              [&::-webkit-scrollbar-track]:bg-[#07484A]
								  [&::-webkit-scrollbar-thumb]:bg-[#70908B]
								  [&::-webkit-scrollbar-thumb]:h-[1px]
								  [&::-webkit-scrollbar-thumb]:w-[20px]
								  [&::-webkit-scrollbar]:w-1
								  dark:[&::-webkit-scrollbar-track]:bg-[#07484A]
								  dark:[&::-webkit-scrollbar-thumb]:bg-[#70908B]
								  dark:[&::-webkit-scrollbar-thumb]:h-[1px] relative">
          	  	  	  {/*2 card main container start*/}
          	  	  	  <div className="grid md:grid-cols-16 col-span-12 m-1 gap-2">
          	  	  	  	
          	  	  	  	  <div className="grid grid-cols-1 md:grid-cols-8 gap-2">
          	  	  	  	   <div className="h-[12rem] md:col-span-3  rounded-lg bg-cover bg-no-repeat bg-center" style={{ backgroundImage: `url("/images/living-place.jpg")` }}></div>

          	  	  	  	   <div className="grid grid-cols-1 md:col-span-5 relative  rounded-lg bg-[#FDFBF8] p-4">
          	  	  	  	      <div className="flex justify-between items-center">
             	  	  	  	  	  <h1 className="font-medium font-opensans text-[#07484A]">Living Room Family Set</h1>
             	  	  	  	  	  <h2 className="font-bold font-opensans text-[#07484A]">$229.99</h2>
          	  	  	  	      </div>
          	  	  	  	      <div>⭐⭐⭐⭐⭐</div>
             	  	  	  	  	  <h2 className="font-normal font-opensans text-[#07484A]">
             	  	  	  	  	  	Lorem ipsum dolor sit amet, consectetur adipiscing elit.
             	  	  	  	  	  </h2>
          	  	  	  	      <div className="font-normal hover:underline font-opensans text-[#07484A]">See Details</div>
          	  	  	  	    </div>
          	  	  	     </div>

          	  	  	     <div className="grid grid-cols-1 md:grid-cols-8 gap-2">
          	  	  	  	   <div className="h-[12rem] md:col-span-3 rounded-lg bg-cover bg-no-repeat bg-center" style={{ backgroundImage: `url("/images/living-place.jpg")` }}></div>

          	  	  	  	   <div className="grid grid-cols-1 md:col-span-5 relative rounded-lg bg-[#FDFBF8] p-4">
          	  	  	  	      <div className="flex justify-between items-center">
             	  	  	  	  	  <h1 className="font-medium font-opensans text-[#07484A]">Living Room Family Set</h1>
             	  	  	  	  	  <h2 className="font-bold font-opensans text-[#07484A]">$229.99</h2>
          	  	  	  	      </div>
          	  	  	  	      <div>⭐⭐⭐⭐⭐</div>
             	  	  	  	  	  <h2 className="font-normal font-opensans text-[#07484A]">
             	  	  	  	  	  	Lorem ipsum dolor sit amet, consectetur adipiscing elit.
             	  	  	  	  	  </h2>
          	  	  	  	      <div className="font-normal hover:underline font-opensans text-[#07484A]">See Details</div>
          	  	  	  	    </div>
          	  	  	     </div>

		          	  	  	   {localStoragePackages.map((packages, index) => (
                                  
                                  <div className="grid grid-cols-1 md:grid-cols-8 gap-2">
		          	  	  	  	   <div className="h-[12rem] md:col-span-3 rounded-lg bg-cover bg-no-repeat bg-center" style={{ backgroundImage: `url(${packages.image})` }}></div>

		          	  	  	  	   <div className="grid grid-cols-1 md:col-span-5 relative rounded-lg bg-[#FDFBF8] p-4">
		          	  	  	  	      <div className="flex justify-between items-center">
		             	  	  	  	  	  <h1 className="font-medium font-opensans text-[#07484A]">{packages.name}</h1>
		             	  	  	  	  	  <h2 className="font-bold font-opensans text-[#07484A]">{packages.price}</h2>
		          	  	  	  	      </div>
		          	  	  	  	      <div>{packages.star}</div>
		             	  	  	  	  	  <h2 className="font-normal font-opensans text-[#07484A]">
		             	  	  	  	  	  {packages.description}
		             	  	  	  	  	  </h2>
		          	  	  	  	      <div className="font-normal hover:underline font-opensans text-[#07484A]">See Details</div>
		          	  	  	  	    </div>
          	  	  	          </div> 
		          	  	  	   	))}


          	  	  	  </div>

          	  	  	  </div>
          	  	  	  	    {/*3rd scroll div*/}
			 					<div className="absolute hidden md:block bottom-0 right-[-18px] bg-white p-1 flex flex-col col-span-1 gap-2 justify-evenly min-h-[10%]">
				 					<div onClick={scrollTop} className="cursor-pointer w-8 h-8 aspect-[1/1] rounded-full p-2  bg-[#E0EFF6]">
			 							 <img src="./images/uparrow-icon.png" alt="uparrow icon" className="w-full h-full object-contain"  />
			 						</div>
			 						<div onClick={scrollBottom} className="cursor-pointer w-8 h-8 aspect-[1/1] rounded-full p-2  bg-[#F9D9DA]">
			 							 <img src="./images/downarrow-icon.png" alt="downarrow icon" className="w-full h-full object-contain"  />
			 						</div>
			 					</div>
          	  	  	 </div>

          	  	  </div>
          	  </div>
          </div>
		)
}

export default SpecialPackage;
import Header from "./Header";
import Button from "./Button";
import { useState } from "react";

function CategoryCard({ ChildComponents, subCategoryName, style, bg }) {
	const [ isHover, setIsHover ] = useState(false);

	function isShowHoverHandler() {
		setIsHover(true)
	}

	function isShowHideHandler() {
		setIsHover(false)
	}

	return (
		  <div onMouseEnter={isShowHoverHandler} onMouseLeave={isShowHideHandler} style={{backgroundImage: bg}} className="rounded-lg bg-cover bg-no-repeat bg-gray-400 md:gap-8 p-5 aspect-[3/2] md:aspect-[3/2] grid grid-cols-1 place-items-center place-content-center">
		  	   <Header name={subCategoryName} style="font-playfair text-4xl text-white" />
		  	   <Button
               name="Explore"
  	           style={`font-opensans bg-[#E0EFF6] text-[#07484A] p-4 w-[140px] text-xl rounded-lg transform transition-all duration-500 ease-in-out ${
               isHover ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
                    }`}
                    />

		  </div>
		)
}

export default CategoryCard;


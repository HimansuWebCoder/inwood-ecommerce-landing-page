import Header from "./ui/Header";
import SubHeader from "./ui/SubHeader";
import Button from "./ui/Button";
import Icon from "./ui/Icon";
import Image from "./ui/Image";
import ProductCard from "./ui/ProductCard";
import products from "./data/products.json"

import { useRef } from "react";

function PopularProducts() {
const scrollRef = useRef(null);

const scrollLeft = () => {
  if (scrollRef.current) scrollRef.current.scrollBy({ left: -400, behavior: 'smooth' });
};

const scrollRight = () => {
  if (scrollRef.current) scrollRef.current.scrollBy({ left: 400, behavior: 'smooth' });
};

const localStorageProducts = JSON.parse(localStorage.getItem('products')) || [];

	return (
		  <div className="grid grid-cols-1 gap-10 p-4 md:p-14 bg-contain bg-no-repeat bg-left" style={{ backgroundImage: `url("/images/side-chair.png")` }}>
		  	  <div className="w-full text-center">
		  	  	 <Header name="Popular Products" style="font-playfair text-4xl text-[#07484A] font-bold"  />
		  	  </div>
		  	  
		  	  <div ref={scrollRef} className="flex flex-nowrap gap-4 overflow-auto">
		  	      {
		  	      	products.map((product, index) => {

			  	  	  return <ProductCard 
				  	  	  productImage={product.image}
				  	  	  productAlt={product.image}
				  	  	  productName={product.name}
				  	  	  productDescription={product.description}
		              price={product.price}
		              bgColor={product.bgcolor}
			  	  	   />
		  	      	})
		  	      }
		  	      {
		  	      	localStorageProducts.map((product, index) => {
		  	      		return <ProductCard 
							  	  	  productImage={product.image}
							  	  	  productAlt={product.image}
							  	  	  productName={product.name}
							  	  	  productDescription={product.description}
					              price={product.price}
					              bgColor={product.bgcolor}
						  	  	/>
		  	      	})
		  	      }
		  	  </div>

		  	  <div className="max-w-full flex justify-end md:flex hidden">
		  	     <div className="flex justify-center items-center gap-4">
			  	  	  <div className="cursor-pointer w-8 p-2 h-8 aspect-[1/1]  rounded-full bg-[#E0EFF6]" onClick={scrollLeft}>
			  	  	  	  <img className="w-full h-full object-contain" src="./images/left-arrow.png" alt="left arrow" />
			  	  	  </div>
			  	  	  <div className="cursor-pointer w-8 p-2 h-8 aspect-[1/1] rounded-full bg-[#F9D9DA]" onClick={scrollRight}>
			  	  	  	  <img className="w-full h-full object-contain" src="./images/right-arrow.png" alt="right arrow" />
			  	  	  </div>
		  	  	 </div>
		  	  </div>
		  	  <div className="w-full flex justify-center">
		 			   <div className="flex justify-around items-center w-fit gap-3 p-4 bg-[#70908B] rounded-lg">
	    	 				<Button name="Explore all items" style="col-span-7 font-bold font-opensans text-sm md:text-xl text-white rounded-lg" />
    		 			    <Icon 
    		 			    icon="./images/right-arrow-white.png" 
    		 			    alt="right arrow icon" 
    		 			    iconContainerStyle="w-5 h-5" 
    		 			    style="col-span-1 w-full h-full object-contain" />
		 			   </div>
		 			</div>
		 			<div>
		 		</div>
		  </div>
		)
}

export default PopularProducts;

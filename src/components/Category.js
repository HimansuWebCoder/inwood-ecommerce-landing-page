import Header from "./ui/Header";
import Card from "./ui/Card";
import SubHeader from "./ui/SubHeader";
import Button from "./ui/Button";
import CategoryCard from "./ui/CategoryCard";
import Icon from "./ui/Icon";
import Input from "./ui/Input";
import categories  from "./data/category.json";
import { useState } from "react";
import { useRef } from "react";


function Category({name, style}) {
	const [selectCategory, setSelectCategory] = useState("All");

	const scrollRef = useRef(null);

	const scrollTop = () => {
	  if (scrollRef.current) scrollRef.current.scrollBy({ top: 400, behavior: 'smooth' });
	};

	const scrollBottom = () => {
	  if (scrollRef.current) scrollRef.current.scrollBy({ top: -400, behavior: 'smooth' });
	};

	const localStorageCategory = JSON.parse(localStorage.getItem('category')) || [];


	return (
		 <div className="max-w-full grid grid-cols-1 gap-10 p-4 md:p-20">
		 	<Header name="Explore by Category" style="w-full text-center font-playfair text-3xl md:text-4xl font-bold text-[#07484A]" />
		 	<div className="grid md:grid-cols-10 gap-4">
		 	{/* Left Sidebar Start*/}
		 		<div className="flex md:w-full lg:w-fit justify-between  flex-col md:col-span-3 gap-4">

		 		{/* Search Sidebar Start*/}
		 			<div className="grid grid-cols-8 md:grid-cols-8 row-span-1  p-2 md:p-4 place-content-center bg-[#F0F0F0] rounded-lg">
		 			    <Icon 
		 			    icon="./images/search-icon2.png" 
		 			    style="w-full h-full object-contain" 
		 			    iconContainerStyle="w-8 h-8 col-span-1" 
		 			    alt="search icon" 
		 			    />

		 				<Input 
		 				type="text"
		 				inputStyle="font-roboto w-full h-full bg-[#F0F0F0] focus:outline-none text-2xl"
		 				inputContainerStyle="col-span-7 "
		 				placeholder="Search"
		 				/>
		 			</div>
		 		{/* Search Sidebar End*/}

		 		{/* Search Sidebar Links Start*/}
		 			<div className="flex justify-between max-w-full">
		 				<div className="col-span-11 w-full relative">
		 					<ul ref={scrollRef}  className="flex text-[#07484A] 
		 					      [&::-webkit-scrollbar]:w-1
								  [&::-webkit-scrollbar-track]:bg-[#07484A]
								  [&::-webkit-scrollbar-thumb]:bg-[#70908B]
								  [&::-webkit-scrollbar-thumb]:h-[1px]
								  [&::-webkit-scrollbar-thumb]:w-[20px]
								  [&::-webkit-scrollbar]:w-1
								  dark:[&::-webkit-scrollbar-track]:bg-[#07484A]
								  dark:[&::-webkit-scrollbar-thumb]:bg-[#70908B]
								  dark:[&::-webkit-scrollbar-thumb]:h-[1px]
								  md:flex md:flex-nowrap md:flex-col
                                  grid grid-cols-2 
								  w-full h-[12rem] overflow-auto md:h-[40rem] justify-between font-roboto gap-0 md:gap-16 text-xl p-4">
		 						<li  onClick={() => setSelectCategory("Bedroom")} className="h-fit cursor-pointer hover:underline">Bedroom</li>
		 						<li onClick={() => setSelectCategory("Dinning Room")} className="h-fit cursor-pointer hover:underline">Dinning Room</li>
		 						<li onClick={() => setSelectCategory("Meeting Room")} className="h-fit cursor-pointer hover:underline">Meeting Room</li>
		 						<li onClick={() => setSelectCategory("Workspace")} className="h-fit cursor-pointer hover:underline">Workspace</li>
		 						<li onClick={() => setSelectCategory("Living Room")} className="h-fit cursor-pointer hover:underline">Living Room</li>
		 						<li onClick={() => setSelectCategory("Kitchen")} className="h-fit cursor-pointer hover:underline">Kitchen</li>
		 						<li className="h-fit cursor-pointer hover:underline">Bedroom</li>
		 						<li className="h-fit cursor-pointer hover:underline">Meeting Room</li>
		 						<li className="h-fit cursor-pointer hover:underline">Workspace</li>
		 						<li className="h-fit cursor-pointer hover:underline">Kitchen</li>
		 						<li className="h-fit cursor-pointer hover:underline">Bedroom</li>
		 						<li className="h-fit cursor-pointer hover:underline">Meeting Room</li>
		 						<li className="h-fit cursor-pointer hover:underline">Workspace</li>
		 					</ul>
		 					<div className="md:flex md:block hidden flex-col absolute bottom-0 right-[-18px] p-1 bg-white col-span-1 md:gap-4 h-[5rem]">
		 						<div onClick={scrollTop} className="cursor-pointer w-8 h-8 aspect-[1/1] rounded-full p-2  bg-[#E0EFF6]">
		 							 <img src="./images/uparrow-icon.png" alt="uparrow icon" className="w-full h-full object-contain"  />
		 						</div>
		 						<div onClick={scrollBottom} className="cursor-pointer w-8 h-8 aspect-[1/1] rounded-full p-2  bg-[#F9D9DA]">
		 							 <img src="./images/downarrow-icon.png" alt="downarrow icon" className="w-full h-full object-contain"  />
		 						</div>
		 					</div>
		 				</div>
		 			</div>
		 		{/* Search Sidebar Links End*/}

		 		{/* Category Button Links Start*/}
		 			<div className="w-full  flex justify-center lg:items-center lg:justify-start lg:items-center">
		 			   <div className="flex justify-around items-center w-fit gap-3 p-4 bg-[#70908B] rounded-lg">
		 			   <button onClick={() => setSelectCategory("All")} className="col-span-7 font-opensans  text-sm font-bold md:text-xl text-white rounded-lg">All Categories</button>
    		 			    <Icon 
    		 			    icon="./images/right-arrow-white.png" 
    		 			    alt="right arrow icon" 
    		 			    iconContainerStyle="w-5 h-5" 
    		 			    style="col-span-1 w-full h-full object-contain" />
		 			   </div>
		 			</div>
		 		{/* Category Button Links End*/}
		 		</div>

		 		<div className="grid-cols-1 grid md:grid-cols-2  md:col-span-7 gap-4 md:h-[50rem] h-[40rem] [&::-webkit-scrollbar]:hidden overflow-auto">

					  {(selectCategory === "Bedroom" || selectCategory === "All") && (
					  	<>
					    <CategoryCard bg="url('/images/bedroom.jpg')" subCategoryName="Bedroom" />
					     {localStorageCategory.map((category, index) => {
					     	return (
					              <CategoryCard bg={`url(${category.image})`} subCategoryName={category.name} />
					     		)
					     })}
					    </>
					  )}

					  {(selectCategory === "Dinning Room" || selectCategory === "All") && (
					    <CategoryCard bg="url('/images/dinning-room.jpg')" subCategoryName="Dinning Room" />
					  )}

					  {(selectCategory === "Meeting Room" || selectCategory === "All") && (
					    <CategoryCard bg="url('/images/meeting-room.jpg')" subCategoryName="Meeting Room" />
					  )}
					  {(selectCategory === "Workspace" || selectCategory === "All") && (
					    <CategoryCard bg="url('/images/workplace.jpg')" subCategoryName="Workspace" />
					  )}
					  {(selectCategory === "Living Room" || selectCategory === "All") && (
					    <CategoryCard bg="url('/images/living-place.jpg')" subCategoryName="Living Room" />
					  )}
					  {(selectCategory === "Kitchen" || selectCategory === "All") && (
					    <CategoryCard bg="url('/images/kitchen.jpg')" subCategoryName="Kitchen" />
					  )}
		 		</div>
		 	{/* Left Sidebar Start*/}
		 	</div>
		 </div>
		)
}

export default Category;
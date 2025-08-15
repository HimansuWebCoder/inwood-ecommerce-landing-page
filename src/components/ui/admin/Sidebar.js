import { Link } from "react-router";
import { MdOutlineCategory } from "react-icons/md";
import { AiFillProduct } from "react-icons/ai";
import { GoPackage } from "react-icons/go";
import { MdOutlineBedroomChild } from "react-icons/md";
import { MdOutlineFolderSpecial } from "react-icons/md";
import { VscFeedback } from "react-icons/vsc";
import { IoIosAddCircleOutline } from "react-icons/io";

import Category from "./Category";
import PopularProducts from "./PopularProducts";
import SpecialPackage from "./SpecialPackage";
import Rooms from "./Rooms";
import Benefits from "./Benefits";
import Testimonials from "./Testimonials";
import Modal from "../Modal";

import PopularProductForm from "../forms/PopularProductForm";
import CategoryForm from "../forms/CategoryForm";
import BenefitsForm from "../forms/BenefitsForm";
import RoomsForm from "../forms/RoomsForm";
import SpecialPackagesForm from "../forms/SpecialPackagesForm";
import TestimonialsForm from "../forms/TestimonialsForm";

import { useState } from "react";

function Sidebar() {
	const [selectedCategory, setSelectedCategory] = useState("All");

	const [ isShow, setIsShow ] = useState(false);

  function isShowHandler() {
     setIsShow(true)
  }

  function isHideHandler() {
  	setIsShow(false)
  }

  console.log(isShow)


	return (
		 <div className="grid grid-cols-1 md:grid-cols-12 md:h-screen">

		 <div className="col-span-2 h-full flex overflow-x-auto md:flex md:flex-col gap-8 p-4 border-r-2 ">
		 		<div onClick={() => setSelectedCategory("Category")} className="flex justify-center items-center m-2 p-2 w-fit h-fit rounded-lg shadow-md md:shadow-none items-center gap-4 cursor-pointer">
		 			<MdOutlineCategory size="40" />
		 			<p className="text-[#3D8D7A] font-poppins text-md">Category</p>
		 		</div>

		 		<div onClick={() => setSelectedCategory("Popular Products")} className="flex justify-center items-center p-2 w-fit h-fit rounded-lg shadow-md md:shadow-none items-center gap-4 cursor-pointer">
		 			<AiFillProduct size="40" />
		 			<p className="text-[#3D8D7A] font-poppins text-md">Popular Products</p>
		 		</div>
		 		<div onClick={() => setSelectedCategory("Special Packages")} className="flex justify-center items-center p-2 w-fit h-fit rounded-lg shadow-md md:shadow-none items-center gap-4 cursor-pointer">
		 			<GoPackage size="40" />
		 			<p className="text-[#3D8D7A] font-poppins text-md">Special Packages</p>
		 		</div>
		 		<div onClick={() => setSelectedCategory("Rooms")} className="flex justify-center items-center p-2 w-fit h-fit rounded-lg shadow-md md:shadow-none items-center gap-4 cursor-pointer">
		 			<MdOutlineBedroomChild size="40" />
		 			<p className="text-[#3D8D7A] font-poppins text-md">Rooms</p>
		 		</div>
		 	{/*	<div onClick={() => setSelectedCategory("Benefits")} className="flex justify-center items-center p-2 w-fit h-fit rounded-lg shadow-md md:shadow-none items-center gap-4 cursor-pointer">
		 			<MdOutlineFolderSpecial size="40" />
		 			<p className="text-[#3D8D7A] font-poppins text-md">Benefits</p>
		 		</div>
		 		<div onClick={() => setSelectedCategory("Testimonials")} className="flex justify-center items-center p-2 w-fit h-fit rounded-lg shadow-md md:shadow-none items-center gap-4 cursor-pointer">
		 			<VscFeedback size="40" />
		 			<p className="text-[#3D8D7A] font-poppins text-md">Testimonials</p>
		 		</div>*/}
		 	</div>

		 	<div className="col-span-10 grid grid-cols-1 h-full w-full p-2">
		 	<div className=" h-fit flex justify-end items-center">
		 		  <button onClick={isShowHandler} className="flex justify-center items-center gap-2 rounded-md bg-[#FAF7F3] p-2 shadow-lg">
		 		  	  <IoIosAddCircleOutline size="30" className="" />
		 		  	  <p className="font-bold text-black font-poppins text-md">Add</p>
		 		  </button>
		 	</div>

		 	{/*{
		 		isShow && <Modal isTrue={isHideHandler} />
		 	}*/}


                 
                  <div className={isShow ? `block` : "hidden"}>
									 	{(selectedCategory === "Category") && (
							                    <Modal isTrue={isHideHandler} child={<CategoryForm/>} />
									 		)}
                  </div>

              <div className={isShow ? `block` : "hidden"}>
	              {(selectedCategory === "Popular Products") && (
	                    <Modal isTrue={isHideHandler} child={<PopularProductForm/>} />
			 	        )}
		 	        </div>

            <div className={isShow ? `block` : "hidden"}>
              {(selectedCategory === "Special Packages") && (
                    <Modal isTrue={isHideHandler} child={<SpecialPackagesForm/>} />
		 	         )}
             </div>

             <div className={isShow ? `block` : "hidden"}>
              {(selectedCategory === "Rooms") && (
                    <Modal isTrue={isHideHandler} child={<RoomsForm/>} />
		 	        )}
		 	        </div>
            
            <div className={isShow ? `block` : "hidden"}>
              {(selectedCategory === "Benefits") && (
                    <Modal isTrue={isHideHandler} child={<BenefitsForm/>} />
		 	       )}
             </div>
             
             <div className={isShow ? `block` : "hidden"}>
	              {(selectedCategory === "Testimonials") && (
	                    <Modal isTrue={isHideHandler} child={<TestimonialsForm/>} />
			 	        )}
		 	        </div>
            



		 	<div className="">
		 		{(selectedCategory === "Category") && (
					    <Category />
			     )}

		 		{(selectedCategory === "Popular Products") && (
					    <PopularProducts />
			     )}

		 		{(selectedCategory === "Special Packages") && (
					    <SpecialPackage />
			     )}
		 		
		 		{(selectedCategory === "Rooms") && (
					    <Rooms />
			     )}
		 	{/*	
		 		{(selectedCategory === "Benefits") && (
					    <Benefits />
			     )}
		 		
		 		{(selectedCategory === "Testimonials") && (
					    <Testimonials />
			     )}*/}
		 	</div>
		 	</div>
		 </div>
		)
}

export default Sidebar;

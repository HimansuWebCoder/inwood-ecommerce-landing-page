import { useState, useEffect } from 'react';
import { MdOutlineDeleteOutline } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import { useNavigate } from "react-router";
import Modal from "../Modal";

function localStoragePackages() {
	return JSON.parse(localStorage.getItem('packages'));
}

function SpecialPackagesForm() {
	const [packages, setPackages] = useState(localStoragePackages() || []);
	const [inputValue, setInputValue] = useState('');
   const [inputImg, setInputImg] = useState('');
   const [inputStar, setInputStar] = useState('');
   const [inputDescription, setInputDescription] = useState('');
   const [inputPrice, setInputPrice] = useState('');

	const [editIndex, setEditIndex] = useState(null);
	const [editValue, setEditValue] = useState('');
	const [editImg, setEditImg] = useState('');
	const [editDescription, setEditDescription] = useState('');
	const [editPrice, setEditPrice] = useState('');
	const [editStar, setEditStar] = useState('');


	useEffect(() => {
    localStorage.setItem('packages', JSON.stringify(packages));
  }, [packages]);

// Add packages
  function addPackages() {
    const newPackages = {
      name: inputValue,
      image: inputImg,
      description: inputDescription,
      price: inputPrice,
      star: inputStar
    };

    setPackages([...packages, newPackages]);
    setInputValue('');
    setInputImg("");
    setInputDescription("");
    setInputPrice("");
    setInputStar();
  };

  // Edit packages
  function editPackages(index) {
    setEditIndex(index);
    setEditValue(packages[index].name);
    setEditImg(packages[index].image);
    setEditDescription(packages[index].description);
    setEditPrice(packages[index].price);
    setEditStar(packages[index].star);
  };

// Save packages
  function saveEditedpackages() {
    const updatedPackages = [...packages];
    updatedPackages[editIndex] = {...updatedPackages[editIndex], 
    	name: editValue, 
    	image: editImg, 
    	description: editDescription, 
    	price: editPrice,
    	star: editStar
    	 };

    setPackages(updatedPackages);
    setEditIndex(null);
    setEditValue('');
    setEditImg('');
    setEditDescription('');
    setEditPrice('');
    setEditStar('');
  };

  // Delete packages
  function deletePackages(index) {
    const updatedPackages = packages.filter((_, i) => i !== index);
    setPackages(updatedPackages);
  };

	return (
         <div className="flex flex-col gap-2 p-4 md:p-10 max-w-fit h-screen rounded-md m-3 ">
            <h1 className="font-medium font-inter text-2xl md:text-4xl text-[#C96868]">Add Your Special Packages</h1>
          	 {/*<form className="grid grid-cols-1 md:grid-cols-2 gap-8">*/}
          	 <form className="flex flex-col gap-6">
               <div>
          	    <label className="font-poppins border-gray-400 text-[#E78F81]" htmlFor="package-image">Image</label>
			       <input value={inputImg} onChange={(e) => setInputImg(e.target.value)} className="font-poppins w-full h-12 p-1 bg-gray-100" id="package-image" type="text" placeholder="Add your package image"/><br/>
			      </div>
			      <div>
          	    <label className="font-poppins text-[#E78F81]" htmlFor="package-name">Name</label>
				    <input value={inputValue} onChange={(e) => setInputValue(e.target.value)} className="font-poppins w-full h-12 p-1  rounded-lg bg-gray-100 focus:outline-none border-gray-400" placeholder="Add your package name here" id="package-name" type="text"/><br/>
				   </div>
				   <div>
				    <label className="font-poppins text-[#E78F81]" htmlFor="rating">Star-Rating</label>
				    <input value={inputStar} onChange={(e) => setInputStar(e.target.value)} className="font-poppins w-full h-12 p-1 rounded-lg bg-gray-100 focus:outline-none border-gray-400" placeholder="Add your rating here" id="rating" type="text"/><br/>
				   </div>
				   <div>
          	    <label className="font-poppins text-[#E78F81]" htmlFor="package-price">Price</label>
				    <input value={inputPrice} onChange={(e) => setInputPrice(e.target.value)} className="font-poppins w-full h-12 p-1 rounded-lg bg-gray-100 focus:outline-none border-gray-400" placeholder="Add your package price here" id="package-price" type="text"/><br/>
				   </div>
				   <div>
				     <label className="font-poppins text-[#E78F81]" htmlFor="description">Description</label>
				     <input value={inputDescription} onChange={(e) => setInputDescription(e.target.value)} className="font-poppins w-full h-12 p-1 rounded-lg bg-gray-100 focus:outline-none border-gray-400" placeholder="Add your package description here" id="description" type="text"/>
				   </div>
				    <button onClick={addPackages} className="font-poppins bg-red-400 text-white font-bold md:w-[8rem] h-10 md:p-0 p-2 rounded-lg" type="submit">Submit</button>
			</form>
          </div>
		)
}

export default SpecialPackagesForm;

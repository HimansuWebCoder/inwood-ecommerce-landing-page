import { useState, useEffect } from 'react';
import { MdOutlineDeleteOutline } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import { useNavigate } from "react-router";
import Modal from "../Modal";
import CategoryForm from "../forms/CategoryForm";

function localStoragePackages() {
	return JSON.parse(localStorage.getItem('packages'));
}

function SpecialPackage() {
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
         <div className="flex flex-col md:flex-row">
      <div className="overflow-y-auto h-[35rem] [&::-webkit-scrollbar]:hidden">
			 <ul className="grid grid-cols-2 md:grid-cols-3 gap-2 relative p-4">
        {packages.map((i, index) => (
          <li key={index}>    
              {editIndex === index ? (
                <Modal child={
              <div className="flex flex-col absolute w-full h-full  top-0 gap-2 p-4 z-10 bg-white rounded-md shadow-xl left-0">
                <div className="flex flex-col gap-2">
                  <label className="font-poppins text-[#E78F81]" htmlFor="special-package-image">Image</label>
                  <input
                    type="text"
                    value={editImg}
                    onChange={(e) => setEditImg(e.target.value)}
                    className="focus:outline-none bg-gray-100 rounded-md p-2"
                    id="special-package-image"
                  />
                </div>
              <div className="flex flex-col gap-2">
                  <label className="font-poppins text-[#E78F81]" htmlFor="special-package-name">Name</label>
                  <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    className="focus:outline-none bg-gray-100 rounded-md p-2"
                    id="special-package-name"
                  /> 
              </div>
                <div className="flex flex-col gap-2">
                  <label className="font-poppins text-[#E78F81]" htmlFor="special-package-description">Description</label>
                  <input
                    type="text"
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="focus:outline-none bg-gray-100 rounded-md p-2"
                    id="special-package-description"
                  />
                 </div>

                 <div className="flex flex-col gap-2">
                  <label className="font-poppins text-[#E78F81]" htmlFor="special-package-price">Price</label>
                  <input
                    type="text"
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                    className="focus:outline-none bg-gray-100 rounded-md p-2"
                    id="special-package-price"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-poppins text-[#E78F81]" htmlFor="special-package-rating">Star Rating</label>
                  <input
                    type="text"
                    value={editStar}
                    onChange={(e) => setEditStar(e.target.value)}
                    className="focus:outline-none bg-gray-100 rounded-md p-2"
                    id="special-package-rating"
                  />
                </div>

                <div className="flex gap-2">
                  <button className="font-poppins bg-[#6A9C89] text-white text-sm font-bold md:w-[4rem] h-fit p-1 rounded-md" onClick={saveEditedpackages}>Save</button>
                  <button className="font-poppins bg-red-400 text-white text-sm font-bold md:w-[4rem] h-fit p-1 rounded-md" >Cancel</button>
                </div>
              </div>
            } />

            ) : (
               // <div className="flex md:flex-row flex-col gap-4 justify-between relative items-center border rounded-lg p-2 w-full">
               <div className="grid  grid-cols-1 md:grid-cols-5 border place-content-center relative place-items-center">

                <div className="flex col-span-2 justify-center items-center">
                  <img src={i.image}  alt="image" className="w-full h-full object-contain" />
                </div>

                {/*<div className="grid grid-cols-3 gap-2">*/}
                <div className="flex flex-col col-span-3 justify-center text-wrap items-center gap-1 text-wrap [&::-webkit-scrollbar]:hidden overflow-y-auto">
                	<h1 className="font-opensans text-sm text-[#3D8D7A] font-bold text-[#333446]">{i.name}</h1>
                	<h2 className="font-opensans text-sm text-[#6A9C89] text-[#3F4F44] max-w-full whitespace-normal break-words">{i.description}</h2>
                	<h2 className="font-opensans text-sm text-[#86A788] font-bold text-[#3D3D3D]">{`$${i.price}`}</h2>
                	<h2 className="font-opensans text-sm text-[#86A788] font-bold text-[#3D3D3D]">{`${i.star}`}</h2>
                </div>

                  <div className="flex justify-center absolute top-3 right-3 flex-col p-1 rounded-lg items-center bg-gray-600 p-1">
                    <FaRegEdit onClick={() => editPackages(index)} size="20" className="cursor-pointer text-white" />
                    <MdOutlineDeleteOutline onClick={() => deletePackages(index)} size="20" className="cursor-pointer text-white " />
                  </div>
              </div>
            )}
              
          </li>
        ))}
      </ul>
      </div>
     </div>
		)
}

export default SpecialPackage;

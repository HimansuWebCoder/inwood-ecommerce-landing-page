import { useState, useEffect } from 'react';
import { MdOutlineDeleteOutline } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import products from '../../data/products.json';
import { useNavigate } from "react-router";
import Modal from "../Modal";

// function initialStoredLocalStorage() {
//   const storedProducts = localStorage.getItem('products');
//   if (storedProducts) {
//     return JSON.parse(storedProducts);
//   } else {
//     localStorage.setItem('products', JSON.stringify(products));
//     return products;
//   }
// }

function localStorageProducts() {
	return JSON.parse(localStorage.getItem('products'));
}

function PopularProducts() {
	const navigateLocation = useNavigate();

	const [product, setProduct] = useState(localStorageProducts() || []);
	const [inputValue, setInputValue] = useState('');
   const [inputImg, setInputImg] = useState('');
   const [inputDescription, setInputDescription] = useState('');
   const [inputPrice, setInputPrice] = useState('');
	const [editIndex, setEditIndex] = useState(null);

	const [editValue, setEditValue] = useState('');
	const [editImg, setEditImg] = useState('');
	const [editDescription, setEditDescription] = useState('');
	const [editPrice, setEditPrice] = useState('');


	useEffect(() => {
    localStorage.setItem('products', JSON.stringify(product));
  }, [product]);

// Add product
  function addProduct() {
    const newProduct = {
      name: inputValue,
      image: inputImg,
      description: inputDescription,
      price: inputPrice
    };

    setProduct([...product, newProduct]);
    setInputValue('');
    setInputImg("");
    setInputDescription("");
    setInputPrice("");
  };

  // Edit product
  function editProduct(index) {
    setEditIndex(index);
    setEditValue(product[index].name);
    setEditImg(product[index].image);
    setEditDescription(product[index].description);
    setEditPrice(product[index].price);
  };

// Save product
  function saveEditedProduct() {
    const updatedProduct = [...product];
    updatedProduct[editIndex] = {...updatedProduct[editIndex], 
    	name: editValue, 
    	image: editImg, 
    	description: editDescription, 
    	price: editPrice };

    setProduct(updatedProduct);
    setEditIndex(null);
    setEditValue('');
    setEditImg('');
    setEditDescription('');
    setEditPrice('');
  };

  // Delete product
  function deleteProduct(index) {
    const updatedProduct = product.filter((_, i) => i !== index);
    setProduct(updatedProduct);
  };

	return (
		<div className="flex flex-col md:flex-row">
      <div className="overflow-y-auto h-[35rem] [&::-webkit-scrollbar]:hidden">
			 <ul className="grid grid-cols-2 md:grid-cols-3 gap-2 relative p-4">
        {product.map((i, index) => (
          <li key={index}>    
              {editIndex === index ? (
                <Modal child={
              <div className="flex flex-col top-0 gap-2 w-full h-full p-4 z-10 bg-white rounded-md shadow-xl left-0">
                <div className="flex flex-col gap-2">
                  <label className="font-poppins text-[#E78F81]" htmlFor="popular-product-image">Image</label>
                  <input
                    type="text"
                    value={editImg}
                    onChange={(e) => setEditImg(e.target.value)}
                    className="focus:outline-none bg-gray-100 rounded-md p-2"
                    id="popular-product-image"
                  />
                </div>
              <div className="flex flex-col gap-2">
                  <label className="font-poppins text-[#E78F81]" htmlFor="popular-product-name">Name</label>
                  <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    className="focus:outline-none bg-gray-100 rounded-md p-2"
                    id="popular-product-name"
                  /> 
              </div>

                <div className="flex flex-col gap-2">
                  <label className="font-poppins text-[#E78F81]" htmlFor="popular-product-description">Description</label>
                  <input
                    type="text"
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="focus:outline-none bg-gray-100 rounded-md p-2"
                    id="popular-product-description"
                  />
                 </div>

                 <div className="flex flex-col gap-2">
                  <label className="font-poppins text-[#E78F81]" htmlFor="popular-product-price">Price</label>
                  <input
                    type="text"
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                    className="focus:outline-none bg-gray-100 rounded-md p-2"
                    id="popular-product-price"
                  />
                </div>

                <div className="flex gap-2">
                  <button className="font-poppins bg-[#6A9C89] text-white text-sm font-bold md:w-[4rem] h-fit p-1 rounded-md" onClick={saveEditedProduct}>Save</button>
                  <button className="font-poppins bg-red-400 text-white text-sm font-bold md:w-[4rem] h-fit p-1 rounded-md" >Cancel</button>
                </div>
              </div>

            } />

            ) : (
               // <div className="flex md:flex-row flex-col gap-4 justify-between relative items-center border rounded-lg p-2 w-full">
               <div className="grid grid-cols-1 p-2 rounded-lg border w-full relative">

                <div className="flex h-[6rem] justify-center col-span-2 items-center">
                  <img src={i.image}  alt="image" className="w-full h-full object-contain" />
                </div>

                {/*<div className="grid grid-cols-3 gap-2">*/}
                <div className="flex flex-col justify-center col-span-3 items-center gap-1 [&::-webkit-scrollbar]:hidden overflow-y-auto">
                	<h1 className="font-opensans text-sm text-[#3D8D7A] font-bold text-[#333446]">{i.name}</h1>
                	<h2 className="font-opensans text-sm text-[#6A9C89] text-[#3F4F44]">{i.description}</h2>
                	<h2 className="font-opensans text-sm text-[#86A788] font-bold text-[#3D3D3D]">{`$${i.price}`}</h2>
                </div>
                  <div className="flex justify-center absolute top-2 right-2 items-center flex-col bg-gray-600 p-1 rounded-md">
                    <FaRegEdit onClick={() => editProduct(index)} size="20" className="text-white cursor-pointer " />
                    <MdOutlineDeleteOutline onClick={() => deleteProduct(index)} size="20" className="text-white cursor-pointer " />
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

export default PopularProducts;

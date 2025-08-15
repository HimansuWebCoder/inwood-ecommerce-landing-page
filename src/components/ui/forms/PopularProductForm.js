import { useState, useEffect } from 'react';
import { MdOutlineDeleteOutline } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import products from '../../data/products.json';
import { useNavigate } from "react-router";

function initialStoredLocalStorage() {
  const storedProducts = localStorage.getItem('products');
  if (storedProducts) {
    return JSON.parse(storedProducts);
  } else {
    localStorage.setItem('products', JSON.stringify(products));
    return products;
  }
}

function localStorageProducts() {
	return JSON.parse(localStorage.getItem('products'));
}

function PopularProductForm() {
	const navigateLocation = useNavigate();

	const [product, setProduct] = useState(localStorageProducts());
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
          <div className="flex flex-col gap-2 p-4 max-w-fit h-fit rounded-md m-3">
            <h1 className="font-medium font-inter text-2xl md:text-4xl text-[#C96868]">Add Your Popular Products</h1>
             {/*<form className="grid grid-cols-1 md:grid-cols-2 gap-8">*/}
      <form className="flex flex-col gap-6">
               <div className="flex flex-col">
                  <label className="font-poppins border-gray-400 text-[#E78F81]" htmlFor="product-image">Image</label>
                 <input value={inputImg} onChange={(e) => setInputImg(e.target.value)} onChange={(e) => setInputImg(e.target.value)} className="h-10 font-poppins p-2 rounded-lg bg-gray-100 focus:outline-none border-gray-400" id="product-image" placeholder="Add your product image" type="text"/>
             </div>
             <div>
                  <label className="font-poppins text-[#E78F81]" htmlFor="product-name">Name</label>
                  <input value={inputValue} onChange={(e) => setInputValue(e.target.value)} className="h-10 font-poppins w-full p-1 rounded-lg bg-gray-100 focus:outline-none border-gray-400" placeholder="Add Your Product Name" id="product-name" type="text"/><br/>
           </div>
           <div>
              <label className="font-poppins text-[#E78F81]" htmlFor="product-description">Description</label>
              <input value={inputDescription} onChange={(e) => setInputDescription(e.target.value)} className="h-10 font-poppins w-full p-1 rounded-lg bg-gray-100 focus:outline-none border-gray-400" placeholder="Add Your Product Description" id="product-description" type="text"/><br/>
            </div>
            <div>
                  <label className="font-poppins text-[#E78F81]" htmlFor="product-price">Price</label>
              <input value={inputPrice} onChange={(e) => setInputPrice(e.target.value)} className="h-10 font-poppins w-full p-1 rounded-lg bg-gray-100 focus:outline-none border-gray-400" placeholder="Add Your Product Price" id="product-price" type="text"/>
            </div>
            <button className="font-poppins bg-red-400 text-white font-bold md:w-[8rem] h-10 p-2 rounded-lg" type="submit" onClick={addProduct}>Submit</button>
      </form>
          </div>
		)
}

export default PopularProductForm;

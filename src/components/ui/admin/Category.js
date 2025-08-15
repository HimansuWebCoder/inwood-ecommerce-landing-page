import { useState, useEffect } from 'react';
import { MdOutlineDeleteOutline } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import productsCategory from '../../data/category.json';
import { useNavigate } from "react-router";
import Modal from "../Modal";
import CategoryForm from "../forms/CategoryForm";

function localStorageCategory() {
  return JSON.parse(localStorage.getItem('category'));
}

function Category() {
  const navigateLocation = useNavigate();

	// const [products, setProducts] = useState(() => initialStoredLocalStorage());
	const [category, setCategory] = useState(() => localStorageCategory() || []);
	const [inputValue, setInputValue] = useState('');
  const [inputImg, setInputImg] = useState('');
	const [editIndex, setEditIndex] = useState(null);

	const [editValue, setEditValue] = useState('');
  const [editImg, setEditImg] = useState('');
  
  const [ isShowModal, setIsShowModal ] = useState(false);

  function showModalHandler() {
     setIsShowModal(true);
  }

	useEffect(() => {
    localStorage.setItem('category', JSON.stringify(category));
  }, [category]);

// Add Category
  function addCategory() {
    const newCategory = {
      name:  inputValue,
      image: inputImg,
    };

    setCategory([...category, newCategory]);
    setInputValue('');
    setInputImg("");
  };

  // Edit Category
  function editCategory(index) {
    setEditIndex(index);
    setEditValue(category[index].name);
    setEditImg(category[index].image);
  };

// Save Category
  function saveEditedCategory() {
    const updatedCategory = [...category];
    updatedCategory[editIndex] = {...updatedCategory[editIndex], name: editValue, image: editImg, };

    setCategory(updatedCategory);
    setEditIndex(null);
    setEditValue('');
    setEditImg('');
  };

  // Delete Category
  function deleteCategory(index) {
    const updatedCategory = category.filter((_, i) => i !== index);
    setCategory(updatedCategory);
  };

	return (
          <div className="overflow-y-auto h-[35rem] p-4 [&::-webkit-scrollbar]:hidden">
           <div className="overflow-y-auto h-[35rem] [&::-webkit-scrollbar]:hidden">
          {/*<ul className="grid grid-cols-2 gap-4 md:grid-cols-2 md:grid-cols-3 relative p-4">*/}

          <ul className="md:flex gap-4 md:flex-wrap grid grid-cols-2">
           
        {category.map((i, index) => (
          <li key={index}>    
              {editIndex === index ? (
                <Modal child={

                <div className="flex flex-col absolute left-0 right-0 gap-2 p-4 max-w-full h-full z-10 bg-white rounded-md shadow-xl left-0">
                  <div className="flex flex-col gap-2">
                    <label className="font-poppins text-[#E78F81]" htmlFor="category-name">Name</label>
                    <input
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      className="focus:outline-none bg-gray-100 rounded-md p-2"
                      id="category-name"
                    />
                  </div>

                   <div className="flex flex-col gap-2">
                    <label className="font-poppins text-[#E78F81]" htmlFor="name">Image</label>
                    <input
                      type="text"
                      value={editImg}
                      onChange={(e) => setEditImg(e.target.value)}
                      className="focus:outline-none bg-gray-100 rounded-md p-2"
                      id="name"
                    />
                  </div>

                  <div className="flex gap-2">
                    <button className="font-poppins bg-[#6A9C89] text-white text-sm font-bold md:w-[4rem] h-fit p-1 rounded-md" onClick={saveEditedCategory}>Save</button>
                    <button className="font-poppins bg-red-400 text-white text-sm font-bold md:w-[4rem] h-fit p-1 rounded-md" >Cancel</button>
                  </div>
                </div>

                }
              />

            ) : (
               <div style={{backgroundImage: `url(${i.image})`}} className="rounded-lg relative bg-cover bg-no-repeat bg-gray-400 md:gap-8 p-4  gap-4 md:p-5 max-w-[14rem] md:w-[14rem] h-[20rem] flex justify-center items-center flex-col">
                  <h1 className="font-playfair text-2xl md:text-2xl text-white">{i.name}</h1>
                  <button className="font-opensans bg-[#E0EFF6] text-[#07484A] p-2 md:p-4 max-w-[120px] md:max-w-fit text-sm md:text-sm rounded-lg">Explore</button>
                  <div className="flex flex-col absolute top-3 right-3 justify-center items-center bg-gray-600 p-1 rounded-md border">
                    <FaRegEdit onClick={() => editCategory(index)} size="20" className="cursor-pointer text-white" />
                    <MdOutlineDeleteOutline onClick={() => deleteCategory(index)} size="20" className="text-white cursor-pointer" />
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

export default Category;
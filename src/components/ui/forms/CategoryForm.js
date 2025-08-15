import { useState, useEffect } from 'react';
import { MdOutlineDeleteOutline } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import productsCategory from '../../data/category.json';
import { useNavigate } from "react-router";

function initialStoredLocalStorage() {
  const storedCategoryProducts = localStorage.getItem('category');
  if (storedCategoryProducts) {
    return JSON.parse(storedCategoryProducts);
  } else {
    localStorage.setItem('category', JSON.stringify(productsCategory));
    return productsCategory;
  }
}

function CategoryForm() {
  const navigateLocation = useNavigate();

  // const [products, setProducts] = useState(() => initialStoredLocalStorage());
  const [category, setCategory] = useState(() => initialStoredLocalStorage());
  const [inputValue, setInputValue] = useState('');
  const [inputImg, setInputImg] = useState('');
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState('');

  useEffect(() => {
    localStorage.setItem('category', JSON.stringify(category));
  }, [category]);

// Add Category
  function addCategory() {
    const newCategory = {
      name: inputValue,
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
  };

// Save Category
  function saveEditedCategory() {
    const updatedCategory = [...category];
    updatedCategory[editIndex] = {...updatedCategory[editIndex], name: editValue };

    setCategory(updatedCategory);
    setEditIndex(null);
    setEditValue('');
  };

  // Delete Category
  function deleteCategory(index) {
    const updatedCategory = category.filter((_, i) => i !== index);
    setCategory(updatedCategory);
  };

  return (
          <div className="flex flex-col gap-2 p-4 max-w-fit h-fit rounded-md m-3">
            <h1 className="font-medium font-inter text-3xl md:text-4xl text-[#C96868]">Add Your Categories</h1>
           <form className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-4">
              <div className="flex flex-col gap-2">
                <label className="font-poppins border-gray-400 text-[#E78F81]" htmlFor="name">Name</label>
                <input value={inputValue} onChange={(e) => setInputValue(e.target.value)} className="h-8font-poppins p-2 rounded-lg bg-gray-100 focus:outline-none border-gray-400" placeholder="Add your category name" id="name" type="text"/><br/>
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-poppins border-gray-400 text-[#E78F81]" htmlFor="category-image">Image</label>
                <input value={inputImg} onChange={(e) => setInputImg(e.target.value)} className="h-8font-poppins p-2 rounded-lg bg-gray-100 focus:outline-none border-gray-400" placeholder="Add your image" id="category-image" type="text"/>
              </div>
                <button onClick={addCategory} onSubmit={() => navigateLocation("/admin")} className="font-poppins bg-red-400 text-white font-bold md:w-[8rem] h-10 p-2 rounded-lg" type="submit">Submit</button>
           </form>
          </div>
    )
}

export default CategoryForm;
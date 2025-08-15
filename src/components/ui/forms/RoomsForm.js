import { useState, useEffect } from 'react';
import { MdOutlineDeleteOutline } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import productsCategory from '../../data/category.json';
import { useNavigate } from "react-router";
import Modal from "../Modal";
import CategoryForm from "../forms/CategoryForm";

function localStorageRooms() {
	return JSON.parse(localStorage.getItem('rooms'));
}

function RoomsForm() {
	const [rooms, setRooms] = useState(() => localStorageRooms() || []);
  const [inputValue, setInputValue] = useState('');
  const [inputImg, setInputImg] = useState('');
  const [editIndex, setEditIndex] = useState(null);

  const [editValue, setEditValue] = useState('');
  const [editImg, setEditImg] = useState('');
  
  const [ isShowModal, setIsShowModal ] = useState(false);
   
   useEffect(() => {
    localStorage.setItem('rooms', JSON.stringify(rooms));
  }, [rooms]);

// Add Room
  function addRoom() {
    const newRooms = {
      name:  inputValue,
      image: inputImg,
    };

    setRooms([...rooms, newRooms]);
    setInputValue('');
    setInputImg("");
  };

  // Edit Room
  function editRoom(index) {
    setEditIndex(index);
    setEditValue(rooms[index].name);
    setEditImg(rooms[index].image);
  };

// Save Rooom
  function saveEditedRoom() {
    const updatedRoom = [...rooms];
    updatedRoom[editIndex] = {...updatedRoom[editIndex], name: editValue, image: editImg, };

    setRooms(updatedRoom);
    setEditIndex(null);
    setEditValue('');
    setEditImg('');
  };

  // Delete Room
  function deleteRoom(index) {
    const updatedRooms = rooms.filter((_, i) => i !== index);
    setRooms(updatedRooms);
  };

	return (
          <div className="flex flex-col gap-2 p-4 w-full h-fit rounded-md m-3">
            <h1 className="font-medium font-inter text-3xl md:text-4xl text-[#C96868]">Add Your Rooms</h1>
           <form className="grid grid-cols-1 md:grid-cols-1 gap-4 md:gap-4">

            {/*  <div className="flex flex-col gap-2">
                <label className="font-poppins border-gray-400 text-[#E78F81]" htmlFor="name">Name</label>
                <input value={inputValue} onChange={(e) => setInputValue(e.target.value)} className="h-8font-poppins p-2 rounded-lg bg-gray-100 focus:outline-none border-gray-400" placeholder="Add your category name" id="name" type="text"/><br/>
              </div>*/}

              <div className="flex flex-col gap-2">
                <label className="font-poppins border-gray-400 text-[#E78F81]" htmlFor="category-image">Image</label>
                <input value={inputImg} onChange={(e) => setInputImg(e.target.value)} className="h-8font-poppins p-2 rounded-lg bg-gray-100 focus:outline-none border-gray-400" placeholder="Add your image" id="category-image" type="text"/>
              </div>
                <button onClick={addRoom} className="font-poppins bg-red-400 text-white font-bold md:w-[8rem] h-10 p-2 rounded-lg" type="submit">Submit</button>
           </form>
          </div>
		)
}

export default RoomsForm;

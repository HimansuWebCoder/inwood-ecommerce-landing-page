import { useState, useEffect } from 'react';
import { AiOutlineDelete } from "react-icons/ai";
import { FaRegEdit } from "react-icons/fa";
import productsCategory from '../../data/category.json';
import { useNavigate } from "react-router";
import Modal from "../Modal";
import CategoryForm from "../forms/CategoryForm";

function localStorageRooms() {
	return JSON.parse(localStorage.getItem('rooms'));
}

function Rooms() {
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
         <div className="overflow-y-auto h-[35rem] [&::-webkit-scrollbar]:hidden">
          {/*<ul className="grid grid-cols-2 border gap-4 md:grid-cols-2 md:grid-cols-3 relative p-4">*/}
          <ul className="grid grid-cols-2 md:flex gap-4 md:items-center md:justify-start md:flex-wrap relative p-4">
           
        {rooms.map((i, index) => (
          <li key={index}>    
              {editIndex === index ? (
              	<Modal child={

              <div className="flex flex-col absolute top-0 left-0 right-0 gap-2 p-4 max-w-full h-full z-10 bg-white rounded-md shadow-xl left-0">

               {/* <div className="flex flex-col gap-2">
                  <label className="font-poppins text-[#E78F81]" htmlFor="rooms-name">Name</label>
                  <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    className="focus:outline-none bg-gray-100 rounded-md p-2"
                    id="rooms-name"
                  />
                </div>*/}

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
                  <button className="font-poppins bg-[#6A9C89] text-white text-sm font-bold md:w-[4rem] h-fit p-1 rounded-md" onClick={saveEditedRoom}>Save</button>
                  <button className="font-poppins bg-red-400 text-white text-sm font-bold md:w-[4rem] h-fit p-1 rounded-md" >Cancel</button>
                </div>
              </div>

              	} />

            ) : (
               <div style={{backgroundImage: `url(${i.image})`}} className="rounded-lg relative bg-cover bg-no-repeat bg-gray-400 md:gap-8 p-4 md:p-5 w-[10rem] h-[10rem] flex justify-center items-center">
                  {/*<h1 className="font-playfair text-2xl md:text-2xl text-white">{i.name}</h1>*/}
                  {/*<button className="font-opensans bg-[#E0EFF6] text-[#07484A] p-2 md:p-4 max-w-[120px] md:w-fit text-sm md:text-sm rounded-lg">Explore</button>*/}
                  <div className="flex flex-col justify-center  items-center border p-1 rounded-md absolute top-2 bg-gray-600 right-2 ">
                    <FaRegEdit onClick={() => editRoom(index)} size="20" className="cursor-pointer text-white" />
                    <AiOutlineDelete onClick={() => deleteRoom(index)} size="20" className="text-white cursor-pointer" />
                  </div>
               </div>
            )}
              
          </li>
        ))}
      </ul>
          </div>
		)
}

export default Rooms;

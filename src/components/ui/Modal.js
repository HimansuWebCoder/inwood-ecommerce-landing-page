import { useState } from "react";
import { IoMdClose } from "react-icons/io";

function Modal({child, isTrue}) {
 const [ isShowModal, setIsShowModal ] = useState(false);

 function isShowModalHandler() {
 	setIsShowModal(true)
 }

 // console.log(isShowModal)

	return (
         <div style={{backgroundImage: `url("./images/bg.png")`}} className={isShowModal ? "hidden" : `flex justify-center items-center backdrop-filter backdrop-blur-[2px] fixed w-screen fixed top-0 left-0 z-20 h-screen border top-0 left-0`}>
         	 <div  className="border w-[35rem] h-[35rem] flex justify-center items-start relative m-auto bg-white rounded-lg">
         	    <div onClick={isTrue} className="absolute top-0 right-0">
         	    	<IoMdClose size="40" />
         	    </div>
         	    {child}
         	 </div>
         </div>
		)
}

export default Modal;

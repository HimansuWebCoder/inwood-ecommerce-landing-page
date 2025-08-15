import { Link } from "react-router";
import { FaFacebookF } from "react-icons/fa";
import { TiSocialLinkedin } from "react-icons/ti";
import { FaGooglePlusG } from "react-icons/fa";
import { CgMail } from "react-icons/cg";
import { TbLockPassword } from "react-icons/tb";
import { LuEyeClosed } from "react-icons/lu";
import { LuEye } from "react-icons/lu";
import { useState, useEffect } from "react";

function localStorageUserData() {
  return JSON.parse(localStorage.getItem("userdata"));
}


function Signup() {
   const [ usersData, setUsersData ] = useState(localStorageUserData() || []);
   const [ userEmail, setUserEmail ] = useState("");
   const [ userPassword, setUserPassword ] = useState("");
   const [ userReEnterPassword, setUserReEnterPassword ] = useState("");
   const [ isShowIcon, setIsShowIcon ] = useState(false);
   

   const [ isShowEmailIcon, setisShowEmailIcon ] = useState(true);
   const [ isShowEmailValue, setIsShowEmailValue ] = useState(true);
   const [ isShowPasswordIcon, setIsShowPasswordIcon ] = useState(true);
   const [ isShowReEnterPasswordIcon, setIsShowReEnterPasswordIcon ] = useState(true);

   const [ showInput, setShowInput ] = useState(true);

   useEffect(() => {
      localStorage.setItem('userdata', JSON.stringify(usersData));
   }, [usersData])


   // Add user email
   function userEmailAddHandler(e) {
    e.preventDefault()

     const user = {
      email: userEmail,
      password: userPassword,
    }

     setUsersData([...usersData, user])
     setUserEmail("");
     setUserPassword("");
   }

   function isShowEmailIconHandler() {
      setisShowEmailIcon(!isShowEmailIcon);
   }

   function isShowPasswordIconHandler() {
         setIsShowPasswordIcon(!isShowPasswordIcon);
      }

   function isShowReEnterPasswordIconHandler() {
     setIsShowReEnterPasswordIcon(!isShowReEnterPasswordIcon);
   }

function IsShowIcon() {
   
   function isShowIconHandler() {
     setIsShowIcon(!isShowIcon);
   }

   
   function isShowIconHandler() {
     setIsShowIcon(!isShowIcon);
   }
}

	return (
        <div className="flex justify-center items-center self-center md:h-screen shadow-2xl p-2">

       <div className="grid grid-cols-1 md:grid-cols-2 max-w-[60rem] rounded-3xl shadow-xl">
         <div className="bg-[#2C4E80] flex flex-col max-w-[500px] p-4 justify-center items-center rounded-t-2xl md:rounded-l-3xl">
           <div className="flex flex-col gap-4">
               <h1 className="font-poppins text-4xl text-center font-bold text-white">Hello, Friend!</h1>
               <h2 className="font-poppins text-sm text-center text-white">Login to use your account for every task you can do </h2>
               <div className="w-full h-fit flex justify-center items-center">
                   <Link to="/signin">
                    <button className="font-poppins text-sm text-center font-bold text-white bg-[#2C4E80] border rounded-full w-[200px] h-12 border-white">
                     SIGN IN
                    </button>
                   </Link>
               </div>
            </div>
         </div>

         <div className="gap-4 flex flex-col p-4 rounded-b-3xl md:rounded-r-3xl">
         <h1 className="font-bold text-center text-4xl font-poppins">Sign up</h1>
          <div className="flex w-full justify-center items-center gap-4">
            <div className="border rounded-full aspect-[1/1] p-2">
               <FaFacebookF size="25" />
            </div>
            <div className="border rounded-full aspect-[1/1] p-2">
               <TiSocialLinkedin size="25" />
            </div>
            <div className="border rounded-full aspect-[1/1] p-2">
               <FaGooglePlusG size="25" />
            </div>
         </div>
                <div className="flex justify-center items-center">
                   <p className="font-poppins text-blue-400">Or use your account</p>
                </div>
          <form onSubmit={userEmailAddHandler} className="flex flex-col gap-4">
             <div className="flex flex-col relative">
               {/*<label htmlFor="email">Email <span className="text-red-600 font-bold">*</span></label>*/}
                  <CgMail size='20' className="absolute top-[15px] left-2" />

             {
                     isShowEmailIcon ? (
                        <>
                        <LuEye onClick={isShowEmailIconHandler} size='20' className="absolute cursor-pointer top-[15px] right-2" />
                         <input
                         value={userEmail}
                         onChange={(e) => setUserEmail(e.target.value)}
                         id="email" 
                         type="text" 
                         placeholder="Email" 
                         className="w-full h-12 p-2 pl-8 text-sm rounded-lg focus:outline-none bg-[#F2F2F2]" />
                        </>
                        ) : (
                        <>
                        <LuEyeClosed onClick={isShowEmailIconHandler} size='20' className="absolute cursor-pointer top-[15px] right-2" />
                        <input
                         id="email" 
                         type="text" 
                         placeholder="" 
                         className="w-full h-12 p-2 rounded-lg text-sm pl-8 focus:outline-none bg-[#F2F2F2]" />
                         </>
                        )
                   }
             </div>

             <div className="flex flex-col relative">
               {/*<label htmlFor="password">Password <span className="text-red-600 font-bold">*</span></label>*/}
               <TbLockPassword size='20' className="absolute top-[15px] left-2" />


             {
                     isShowPasswordIcon ? (
                        <>
                         <LuEye onClick={isShowPasswordIconHandler} size='20' className="absolute cursor-pointer top-[15px] right-2" />
                         <input
                         value={userPassword}
                         onChange={(e) => setUserPassword(e.target.value)}
                         id="password" 
                         type="text" 
                         placeholder="Password" 
                         className="w-full h-12 p-2 pl-8 text-sm rounded-lg focus:outline-none bg-[#F2F2F2]" />
                        </>
                        ) : (
                        <>
                        <LuEyeClosed onClick={isShowPasswordIconHandler} size='20' className="absolute cursor-pointer top-[15px] right-2" />
                        <input
                         id="password" 
                         type="text" 
                         placeholder="" 
                         className="w-full h-12 p-2 pl-8 text-sm rounded-lg focus:outline-none bg-[#F2F2F2]" />
                         </>
                        )
                   }
             </div>

              <div className="flex flex-col relative">
               {/*<label htmlFor="password">Password <span className="text-red-600 font-bold">*</span></label>*/}
               <TbLockPassword size='20' className="absolute top-[15px] left-2" />
               {
                     isShowReEnterPasswordIcon ? (
                        <>
                         <LuEye onClick={isShowReEnterPasswordIconHandler} size='20' className="absolute cursor-pointer top-[15px] right-2" />
                         <input
                         id="password" 
                         type="text" 
                         placeholder="Re-Enter Password" 
                         className="w-full h-12 p-2 pl-8 text-sm rounded-lg focus:outline-none bg-[#F2F2F2]" />
                        </>
                        ) : (
                        <>
                        <LuEyeClosed onClick={isShowReEnterPasswordIconHandler} size='20' className="absolute cursor-pointer top-[15px] right-2" />
                        <input
                         id="password" 
                         type="text" 
                         placeholder="" 
                         className="w-full h-12 p-2 pl-8 text-sm rounded-lg focus:outline-none bg-[#F2F2F2]" />
                         </>
                        )
                   }

             </div>
             {/*<div className="flex justify-center items-center">
               <p className="font-poppins text-blue-400">Forgot your password ?</p>
             </div>*/}
             <div className="w-full h-fit flex justify-center items-center">
               <button  type="submit" onClick={userEmailAddHandler} className="font-poppins text-sm text-center font-bold text-white bg-[#182985] border rounded-full w-[200px] h-12 border-white">SIGN UP</button>
                </div>
          </form>
         </div>


         </div>
      </div>
		)
}


export default Signup;

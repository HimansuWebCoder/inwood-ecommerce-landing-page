import { Link, useNavigate } from "react-router"; 
import { FaFacebookF } from "react-icons/fa";
import { TiSocialLinkedin } from "react-icons/ti";
import { FaGooglePlusG } from "react-icons/fa";
import { CgMail } from "react-icons/cg";
import { TbLockPassword } from "react-icons/tb";
import { LuEyeClosed } from "react-icons/lu";
import { LuEye } from "react-icons/lu";
import { useState } from "react";

import ProtectedPath from "../../../routes/Protected";

function Login() {
   const [ isShowEmailIcon, setisShowEmailIcon ] = useState(false);
   const [ isShowEmailValue, setIsShowEmailValue ] = useState(false);
   const [ isShowPasswordIcon, setIsShowPasswordIcon ] = useState(false);
   const navigate = useNavigate();

   const [ email, setEmail ] = useState("");
   const [ password, setPassword ] = useState("");

   function emailValidHandler(e) {
     setEmail(e.target.value);
   }

   function passwordValidHandler(e) {
     setPassword(e.target.value);
   }

   function isShowEmailIconHandler() {
      setisShowEmailIcon(!isShowEmailIcon);
      setIsShowPasswordIcon(!isShowEmailValue);
   }

   function isShowPasswordIconHandler() {
         setIsShowPasswordIcon(!isShowPasswordIcon);
      }

      const loginUser = JSON.parse(localStorage.getItem("userdata"));
      console.log(loginUser)


    const handleLogin = (e) => {
        e.preventDefault();

        const userFound = loginUser.find(
            (user) => user.email === email && user.password === password
        );
        
        if (userFound) {
            navigate("/admin", { replace: true }); 
        } else {
            console.log("Invalid email or password try again.");
        }
    };

	return (
      <div className="flex justify-center items-center self-center md:h-screen p-2">

       <div className="grid grid-cols-1 md:grid-cols-2 max-w-[60rem] rounded-3xl shadow-xl">
         <div className="gap-4 flex flex-col p-4 md:rounded-l-3xl">
         <h1 className="font-bold text-center text-4xl font-poppins">Sign in</h1>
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

         	<form onSubmit={handleLogin} className="flex flex-col gap-4">
           {/* {
               loginUser.map((user, index) => {
                   if (user.email === email && user.password === password) {
                     <Navigate to="/admin" replace />
                   }
               })
            }*/}
         		 <div className="flex flex-col relative">
         		 	 {/*<label htmlFor="email">Email <span className="text-red-600 font-bold">*</span></label>*/}
                   <CgMail size='20' className="absolute top-[15px] left-2" />
                   {
                     isShowEmailIcon ? (
                        <>
                        <LuEye onClick={isShowEmailIconHandler} size='20' className="absolute cursor-pointer top-[15px] right-2" />
               		 	 <input
                         value={email}
                         onChange={emailValidHandler}
               		 	 id="email" 
               		 	 type="text" 
               		 	 placeholder="Email" 
               		 	 className={`w-full h-12 p-2 rounded-lg pl-8 focus:outline-none bg-[#F2F2F2]`} />
                        </>
                        ) : (
                        <>
                        <LuEyeClosed onClick={isShowEmailIconHandler} size='20' className="absolute cursor-pointer top-[15px] right-2" />
                        <input
                         value={email}
                         onChange={emailValidHandler}
                         id="email" 
                         type="text" 
                         placeholder="" 
                         className="w-full h-12 p-2 rounded-lg pl-8 focus:outline-none bg-[#F2F2F2]" />
                         </>
                        )
                   }
         		 </div>

         		 <div className="flex flex-col relative">
                {
                     isShowPasswordIcon ? (
                        <>
                        <LuEye onClick={isShowPasswordIconHandler} size='20' className="absolute cursor-pointer top-[15px] right-2" />
               		 	 <input
                         value={password}
                         onChange={passwordValidHandler}
               		 	 id="password" 
               		 	 type="text" 
               		 	 placeholder="Password" 
               		 	 className="w-full h-12 p-2 rounded-lg pl-8 focus:outline-none bg-[#F2F2F2]" />
                        </>
                        ) : (
                        <>
                        <LuEyeClosed onClick={isShowPasswordIconHandler} size='20' className="absolute cursor-pointer top-[15px] right-2" />
                        <input
                         value={password}
                         onChange={passwordValidHandler}
                         id="password" 
                         type="text" 
                         placeholder="" 
                         className="w-full h-12 p-2 rounded-lg pl-8 focus:outline-none bg-[#F2F2F2]" />
                        </>
                        )
                   }

         		 	 {/*<label htmlFor="password">Password <span className="text-red-600 font-bold">*</span></label>*/}
                <TbLockPassword size='20' className="absolute top-[15px] left-2" />
         		 </div>
         		 <div className="flex justify-center items-center">
         		 	 <p className="font-poppins text-blue-400">Forgot your password ?</p>
         		 </div>
         		 <div className="w-full h-fit flex justify-center items-center">
         		   <button className="font-poppins text-sm text-center font-bold text-white bg-[#182985] border rounded-full w-[200px] h-12 border-white">SIGN IN</button>
                </div>
         	</form>
         </div>

         <div className="border bg-[#2C4E80] flex flex-col max-w-[500px] p-4 justify-center items-center rounded-b-3xl md:rounded-r-3xl">
           <div className="flex flex-col gap-4">
               <h1 className="font-poppins text-4xl text-center font-bold text-white">Hello, Friend!</h1>
               <h2 className="font-poppins text-sm text-center text-white">Enter your personal details and start journey with us</h2>
               <div className="w-full h-fit flex justify-center items-center">
                    <Link to="/signup">
                    <button className="font-poppins text-sm text-center font-bold text-white bg-[#2C4E80] border rounded-full w-[200px] h-12 border-white">
                       SIGN UP
                    </button>
                    </Link>
               </div>
            </div>
         </div>

         </div>
      </div>
		)
}

export default Login;

// const handleLogin = (e) => {
//     e.preventDefault();

//     const userFound = loginUser.find(
//         (user) => user.email === email && user.password === password
//     );

//     if (userFound) {
//         // Here, you'd typically store the authentication status (e.g., user token)
//         // in local storage or a global state management solution.
//         localStorage.setItem('isAuthenticated', 'true'); 
//         // Redirect to the admin dashboard
//         navigate("/admin", { replace: true }); 
//     } else {
//         console.log("Invalid email or password. Please try again.");
//         // Consider updating the UI with an error message instead of just console.log
//     }
// };

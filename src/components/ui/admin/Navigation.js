import Icon from "../Icon";
import ProfileHamBurgerLists from "./ProfileHamBurgerLists";
import { Link } from "react-router";
import { useState } from "react"; 

function Navigation() {
	const [ isShow, setIsShow ] = useState(false);

  function isShowHandler() {
     setIsShow(!isShow)
  }

	return (
         // <div className="max-w-full shadow-md relative p-4 grid-cols-6 grid md:grid-cols-12 place-content-center place-items-center">
         <div className="flex justify-between  relative items-center shadow-md p-4">
            {/* Logo */}
              <div className="col-span-2 md:col-span-2 md:col-span-2 w-fit md:w-fit h-fit">
	              <Link to="/">
	              	 <img src="./images/logo.png" alt="logo" className="w-fit h-full object-contain" />
	              </Link>
              </div>

            {/* Navigation Links */}
               <div className="col-span-3 md:col-span-8 md:block">
               	   <h1 className="font-bold font-poppins text-2xl md:text-4xl text-[#3D8D7A] text-center">Dashboard</h1>
               </div>

            {/* Nav Icons*/}
              <div onClick={isShowHandler} className="w-10 h-10">
                  <img src="./images/profile-icon.png" alt="profile icon" className="w-full h-full object-contain" />
                {/*</div>*/}
              </div> 
              {isShow && (
                      <ProfileHamBurgerLists/>
                  )}
          </div>
		)
}

export default Navigation;

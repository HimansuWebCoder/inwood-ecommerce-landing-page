import Card from "./ui/Card";
import Image from "./ui/Image";
import NavLinks from "./ui/NavLinks";
import Icon from "./ui/Icon";
import HamburgerMenuLists from "./ui/HamburgerMenuLists";
import ProfileHamBurgerLists from "./ui/admin/ProfileHamBurgerLists";
import { useState } from "react";

import { Link, useLocation } from "react-router";
import { CgProfile } from "react-icons/cg";
import { CiLogin } from "react-icons/ci";

function Navigation() {
  const [ isShow, setIsShow ] = useState(false);
  const [ isShowProfile, setIsShowProfile ] = useState(false);
  const location = useLocation();
  console.log(location.pathname);

   console.log(JSON.parse(localStorage.getItem("userdata")));
   
  function isShowHandler() {
     setIsShow(!isShow)
  }

  function isShowProfileHandler() {
     setIsShowProfile(!isShowProfile)
  }

	return (
          <div className="max-w-full relative p-4 grid-cols-1 grid grid-cols-10 place-content-center place-items-center">
            {/* Logo */}
              <Card style="col-span-4 md:col-span-2" ChildComponents={<Image img="./images/logo.png" alt="logo icon" style="w-fit h-full object-contain" />}/>  
            {/* Navigation Links */}
              <Card style="col-span-6 hidden md:block" ChildComponents={<NavLinks />} />
            {/* Nav Icons*/}
              <div className="col-span-5 md:col-span-2">
              	 <div className="grid grid-cols-3 gap-8">
	              	<Icon iconContainerStyle="w-5 h-5" icon="./images/search-icon.png" alt="search icon" style="w-full h-full object-contain" />
	                <Icon iconContainerStyle="w-5 h-5" icon="./images/cart-icon.png" alt="cart icon" style="w-full h-full object-contain" />
                  <div onClick={isShowProfileHandler} className="w-5 h-5 cursor-pointer">
                      <img src="./images/profile-icon.png" alt="profile icon" className="w-full h-full object-contain" />
                  </div> 
                </div>
              </div> 
          {/* Hamburger Menu*/}
              <div onClick={isShowHandler} className="md:hidden col-span-1 md:col-span-6">
                 <img src="./images/hamburger.png" alt="hamburger menu" />
              </div>
              {isShow && (
                      <HamburgerMenuLists/>
                  )}

               {/* Nav Icons*/}
              {isShowProfile && (
                      // <ProfileHamBurgerLists/>
                              <div className="absolute top-16 flex flex-col gap-4 p-4 rounded-md right-1 bg-[#07484A]">
                            <div className="flex gap-2 justify-center items-center">
                               <CgProfile size="20" className="bg-white rounded-full"/>
                               <Link className="hover:underline text-md font-bold font-roboto text-white" to="/">Profile</Link>
                            </div>
                            <div className="flex gap-2 justify-center items-center">
                               <CiLogin size="20" className="text-white rounded-full"/>
                               <Link className="hover:underline text-md font-bold font-roboto text-white" to="/signin">Login</Link>
                            </div>
                            </div>
                  )}
          </div>
		)
}

export default Navigation;

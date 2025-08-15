import { Link } from "react-router";
import { CgProfile } from "react-icons/cg";
import { CiLogout } from "react-icons/ci";

function ProfileHamBurgerLists() {
	return (
		  <div className="absolute top-16 flex flex-col gap-4 p-4 rounded-md right-1 bg-[#07484A]">
		  	  	  <div className="flex gap-2 justify-center items-center">
		  	  	  	 <CgProfile size="20" className="bg-white rounded-full"/>
		  	  	  	 <Link className="hover:underline text-md font-bold font-roboto text-white" to="/">Profile</Link>
		  	  	  </div>
		  	  	  <div className="flex gap-2 justify-center items-center">
		  	  	  	 <CiLogout size="20" className="bg-white rounded-full"/>
		  	  	  	 <Link className="hover:underline text-md font-bold font-roboto text-white" to="/">Logout</Link>
		  	  	  </div>
		  </div>
		)
}

export default ProfileHamBurgerLists;
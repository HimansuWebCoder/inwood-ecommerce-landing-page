import { Link } from "react-router";

function HamburgerMenuLists() {
	return (
		  <div className="absolute top-20 rounded-lg right-1 bg-[#07484A]">
		  	  <ul className="flex flex-col gap-4 font-playfair p-4 text-[#07484A] text-xl">
		  	  	  <li>
		  	  	  	 <Link className="hover:underline text-white" to="/">Home</Link>
		  	  	  </li>
		  	  	  <li>
		  	  	  	 <Link className="hover:underline text-white" to="/">Products</Link>
		  	  	  </li>
		  	  	  <li>
		  	  	  	 <Link className="hover:underline text-white" to="/">Categories</Link>
		  	  	  </li>
		  	  	  <li>
		  	  	  	 <Link className="hover:underline text-white" to="/">About</Link>
		  	  	  </li>
		  	  	  <li>
		  	  	  	 <Link className="hover:underline text-white" to="/">Contact Us</Link>
		  	  	  </li>
		  	  	  <li>
		  	  	  	 <Link className="hover:underline text-white" to="/admin">Dashboard</Link>
		  	  	  </li>
		  	  </ul>
		  </div>
		)
}

export default HamburgerMenuLists;
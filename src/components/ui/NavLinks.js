import { Link } from "react-router";

function NavLinks() {
	return (
		  <div className="">
		  	  <ul className="grid grid-cols-1 md:grid-cols-6 gap-4 place-content-center place-items-center font-playfair text-[#07484A] text-xl">
		  	  	  <li>
		  	  	  	 <Link className="hover:underline" to="/">Home</Link>
		  	  	  </li>
		  	  	  <li>
		  	  	  	 <Link className="hover:underline" to="/">Products</Link>
		  	  	  </li>
		  	  	  <li>
		  	  	  	 <Link className="hover:underline" to="/">Categories</Link>
		  	  	  </li>
		  	  	  <li>
		  	  	  	 <Link className="hover:underline" to="/">About</Link>
		  	  	  </li>
		  	  	  <li>
		  	  	  	 <Link className="hover:underline" to="/">Contact Us</Link>
		  	  	  </li>
		  	  	 {/* <li>
		  	  	  	 <Link className="hover:underline" to="/admin">Dashboard</Link>
		  	  	  </li>*/}
		  	  </ul>
		  </div>
		)
}

export default NavLinks;
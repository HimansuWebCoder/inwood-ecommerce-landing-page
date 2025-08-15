function Footer() {
	return (
		<div className="p-4 md:p-14 grid gap-14 bg-[#F3F6F5]">
			 <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
			 	<div className="grid grid-cols-1 gap-4">
			 		<div className="w-fit h-10 justify-start justify-items-start">
			 			<img src="./images/logo.png" alt="logo icon" className="w-full h-full object-contain" />
			 		</div>
			 		<div className="grid grid-cols-5">
			 			<div className="w-5 h-5">
			 				<img src="./images/facebook-icon.png" alt="facebook-icon" />
			 			</div>
			 			<div className="w-5 h-5">
			 				<img src="./images/instagram-icon.png" alt="instagram-icon" />
			 			</div>
			 			<div className="w-5 h-5">
			 				<img src="./images/linkedin-icon.png" alt="linkedin-icon" />
			 			</div>
			 			<div className="w-5 h-5">
			 				<img src="./images/ball-icon.png" alt="ball-icon" />
			 			</div>
			 			<div className="w-5 h-5">
			 				<img src="./images/twitter-icon.png" alt="twitter-icon" />
			 			</div>
			 		</div>
			 		<div>
			 			<h1 className="font-opensans text-[#07484A] font-bold">Address</h1>
			 			<h3 className="font-opensans text-[#07484A] font-normal">+123 654 987</h3>
			 			<h3 className="font-opensans text-[#07484A] font-normal">877  The Bronx, NY</h3>
			 			<h3 className="font-opensans text-[#07484A] font-normal">14568, USA</h3>
			 		</div>
			 	</div>
			 	<div className="flex flex-col gap-2">
			 	   <div className="">
			 		 <h1 className="font-opensans text-[#07484A] font-bold">My Account</h1>
			 	   </div>
			 		<div className="">
			 			<ul className="grid gap-2">
			 				<li className="font-opensans text-[#07484A] font-normal">Sign in</li>
			 				<li className="font-opensans text-[#07484A] font-normal">Register</li>
			 				<li className="font-opensans text-[#07484A] font-normal">Order status</li>
			 			</ul>
			 		</div>
			 	</div>
			 	<div className="flex flex-col gap-2">
			 		<h1 className="font-opensans text-[#07484A] font-bold">Help</h1>
			 		<div>
			 			<ul className="grid gap-2">
			 				<li className="font-opensans text-[#07484A] font-normal">Shipping</li>
			 				<li className="font-opensans text-[#07484A] font-normal">Returns</li>
			 				<li className="font-opensans text-[#07484A] font-normal">Sizing</li>
			 			</ul>
			 		</div>
			 	</div>
			 	<div className="flex flex-col gap-2">
			 		<h1 className="font-opensans text-[#07484A] font-bold">Shop</h1>
			 		<div>
			 			<ul className="grid gap-2">
			 				<li className="font-opensans text-[#07484A] font-normal">All Products</li>
			 				<li className="font-opensans text-[#07484A] font-normal">Bedroom</li>
			 				<li className="font-opensans text-[#07484A] font-normal">Dinning Room</li>
			 			</ul>
			 		</div>
			 	</div>
			 	<div className="flex flex-col gap-2">
			 		<h1 className="font-opensans text-[#07484A] font-bold">Legal Stuff</h1>
			 		<div>
			 			<ul className="grid gap-2">
			 				<li className="font-opensans text-[#07484A] font-normal">Shipping & Delivery</li>
			 				<li className="font-opensans text-[#07484A] font-normal">Terms & Conditions</li>
			 				<li className="font-opensans text-[#07484A] font-normal">Privacy & Policy</li>
			 			</ul>
			 		</div>
			 	</div>
			 </div>
			 <h2 className="font-opensans text-[#07484A]">Copyright ©2020 INWOOD. All Rights Reserved</h2>
		</div>
		)
}

export default Footer;
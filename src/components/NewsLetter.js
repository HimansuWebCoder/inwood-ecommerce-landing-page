function NewsLetter() {
	return (
         <div className="grid grid-cols-1 md:grid-cols-2 md:h-[25rem] p-2">
         	 <div className="bg-center md:aspect-auto aspect-[2/2] bg-cover bg-no-repeat" style={{ backgroundImage: `url("/images/living-place.jpg")` }}></div>

         	 <div className="grid grid-cols-1 gap-4 p-4 md:p-14 bg-[#E0F6F1]">
         	 	<h1 className="font-playfair text-[#07484A] text-5xl">Join Our <span className="font-bold">Newsletter</span></h1>
         	 	<h3 className="font-roboto text-[#07484A] text-md">Receive exclusive deals, discounts and many offers.</h3>
         	 	<div className="">
         	 	  <input className="font-roboto text-[#C4C4C4] p-2 bg-[#E0F6F1] focus:outline-none" type="text" placeholder="Enter your email"/>
         	 	</div>
         	 	<button className="font-roboto text-white rounded-lg bg-[#70908B] p-2 max-w-[200px] h-fit">Subscribe</button>
         	 </div>
         </div>
		)
}

export default NewsLetter;
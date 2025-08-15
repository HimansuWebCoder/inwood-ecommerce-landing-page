import TestimonialCard from "./ui/TestimonialCard";

function Testimonials() {
	return (
		<div className="grid p-4 grid-cols-1 md:p-14 gap-4">
			 <div className="grid grid-cols-1 text-center gap-4">
			 	  <h1 className="font-playfair font-bold text-4xl text-[#07484A]">Testimonials</h1>
			 	  <h2 className="font-roboto text-[#07484A]">Over 15,000 happy customers.</h2>
			 </div>

			 <TestimonialCard  />
		</div>
		)
}

export default Testimonials;
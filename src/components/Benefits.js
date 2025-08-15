import BenefitsCard from "./ui/BenefitsCard";

function Benefits() {
	return (
		<div className="bg-[#E0EFF6] grid gap-10 p-4 md:p-14 m-2">
			<h1 className="font-playfair font-bold text-4xl text-[#07484A] text-center">Benefits for your expediency</h1>
			<div className="grid grid-cols-1 md:grid-cols-3 place-content-center place-items-center gap-4">
				<BenefitsCard 
				 header="Payment Method" 
				 subHeader="We offer flexible payment options, to make easier."
				 image="./images/payment-method-icon.png" 
				 altImage="payment icon"
				   />
				   <BenefitsCard 
				 header="Return policy" 
				 subHeader="You can return a product within 30 days."
				 image="./images/return-policy-icon.png" 
				 altImage="return policy icon"
				   />
				   <BenefitsCard 
				 header="Customer Support" 
				 subHeader="Our customer support is 24/7."
				 image="./images/customer-support-icon.png" 
				 altImage="customer support icon"
				   />
			</div>
		</div>
		)
}

export default Benefits;
// image, altImage, header, subHeader
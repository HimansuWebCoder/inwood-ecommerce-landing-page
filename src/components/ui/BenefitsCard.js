function BenefitsCard({image, altImage, header, subHeader}) {
	return (
		  <div className="grid grid-cols-1 place-content-center place-items-center text-center gap-4 h-[15rem]">
              <div className="rounded-lg p-2 bg-white w-14 h-14 aspect-[1/1]">
              	 <img src={image} alt={altImage} className="w-full h-full object-contain" />
              </div>
              	 <h1 className="font-bold font-playfair  text-[#07484A] text-2xl">{header}</h1>
              	 <h2 className="font-normal font-opensans text-[#07484A]  text-md">{subHeader}</h2>
		  </div>
		)
}

export default BenefitsCard;
function BenefitsForm() {
	return (
         <div className="flex flex-col gap-2 p-8 w-fit h-fit rounded-md m-3">
            <h1 className="font-medium font-inter text-2xl md:text-4xl text-[#C96868]">Add Your Benefits</h1>
          	 {/*<form className="grid grid-cols-1 md:grid-cols-2 gap-8">*/}
          	 <form className="flex flex-col gap-4">
          	 <div>
          	    <label className="font-poppins text-[#E78F81] border-gray-400 text-[#E78F81]" htmlFor="benefits-icon-img">Image</label>
			       <input className="font-poppins w-full h-12 p-1" id="benefits-icon-img" type="file"/><br/>
			    </div>
			    <div>
          	    <label className="font-poppins text-[#E78F81]" htmlFor="benefit-name">Benefit Name</label>
				    <input className="font-poppins w-full h-12 p-1 rounded-lg bg-gray-100 focus:outline-none border-gray-400" placeholder="Add Your Benefits Name" id="benefit-name" type="text"/><br/>
				 </div>
				 <div>
				    <label className="font-poppins text-[#E78F81]" htmlFor="benefits-description">Description</label>
				    <input className="font-poppins w-full h-12 p-1 rounded-lg bg-gray-100 focus:outline-none border-gray-400" placeholder="Add Your Benefits Description" id="benefits-description" type="text"/><br/>
				  </div>
				    <button className="font-poppins bg-red-400 text-white font-bold md:w-[8rem] h-10 md:p-0 p-2 rounded-lg" type="submit">Submit</button>
			</form>
          </div>
		)
}

export default BenefitsForm;

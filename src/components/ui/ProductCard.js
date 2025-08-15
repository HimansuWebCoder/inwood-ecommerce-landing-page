import Header from "./Header";
import SubHeader from "./SubHeader";
import Image from "./Image";

function ProductCard({productImage, productAlt, productName, productDescription, price, bgColor  }) {
	return (
          <div className="flex justify-around items-center flex-col rounded-lg p-4 w-[400px]" style={{backgroundColor: bgColor}}>
                <div className="w-[200px] h-[200px] flex justify-center items-center">
                	<Image img={productImage} alt={productAlt} style="w-full h-full object-contain" />
                </div>
                <div className="grid grid-cols-1 gap-2">
                	<Header name={productName} style="font-opensans text-[#333446] text-xl" />
                	<SubHeader name={productDescription} style="font-opensans text-[#3F4F44]" />
                	<SubHeader name={`$${price}`} style="font-opensans font-bold text-[#3D3D3D]" />
                </div>
          </div>
		)
}

export default ProductCard;
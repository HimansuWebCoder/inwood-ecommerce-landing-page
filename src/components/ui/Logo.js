import image from "./Image";
function Logo({LogoStyle}) {
	return (
          <div className={`${LogoStyle}`}>
          	   <image img={image} alt="logo icon" style="w-full h-full object-contain" />
          </div>
		)
}

export default Logo;
function Image({img, alt, style}) {
	return (
		  <img src={img} alt={alt} className={`${style}`} />
		)
}

export default Image;
function Icon({icon, alt, style, iconContainerStyle}) {
	return (
		  <div className={`${iconContainerStyle}`}>
             <img src={icon} alt={alt} className={`${style}`} />
          </div>
		)
}

export default Icon;
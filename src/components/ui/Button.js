function Button({name, style}) {
	return (
		  <div className={`${style}`}>
            <button className="w-full h-full">{name}</button>
		  </div>
		)
}

export default Button;
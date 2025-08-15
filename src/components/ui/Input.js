function Input({type, inputStyle, placeholder, inputContainerStyle}) {
	return (
		  <div className={`${inputContainerStyle}`}>
     		  <input type={type} placeholder={placeholder} className={`${inputStyle}`} />
		  </div>
		)
}

export default Input;
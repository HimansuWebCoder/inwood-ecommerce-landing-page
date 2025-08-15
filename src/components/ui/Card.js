function Card({ ChildComponents, style }) {
	return (
		  <div className={`${style}`}>
		  	  {ChildComponents}
		  </div>
		)
}

export default Card;
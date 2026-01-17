import React from 'react'
import "./Card.css"

function Card({ image,  title, narx, aksiya, rt, btn1, oldPrice}) {
    let yulduzcha = "⭐".repeat(rt)
  return (
    <>
   
         <div className='card'>
        <img src={image} alt="" />
        <h3>{title}</h3>
        {aksiya && <p className="skidka">{aksiya}</p>}
       <div className="price-parent">
        <p className='price'>${narx}</p>
        <p className='old-price'>${oldPrice}</p>
       </div>
        <p>{yulduzcha}</p>
        <button className='btn1'>{btn1}</button>
      </div>
    </>
  )
}

export default Card
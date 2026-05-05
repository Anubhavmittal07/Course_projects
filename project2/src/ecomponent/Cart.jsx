import React from 'react'
import "./Cart.css"
export default function Cart({total,cart,product,removeitem})
{
    return(
        <div className="foot">
            <h3>My Cart : </h3>
            {cart.map((product,index)=>{
            return <span key={index}>
                <img src={product.image} alt="" />
                <p>{product.name}</p>
            <button onClick={()=>removeitem(index,product.price)}>Remove this item</button>
            </span>}

            
            )}
            <h4>Total Cart Amount : {total}</h4>
            

        </div>
    );
}
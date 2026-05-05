import React from 'react'
import './Header.css'
import search from './search';


export default function Header({cartcou}){
    return(
        <div className="head">
            <h2>React Ecom App</h2>
            <p>Cart Item : {cartcou}</p>
            
        </div>
    );
}
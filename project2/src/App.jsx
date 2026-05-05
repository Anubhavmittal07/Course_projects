import React from 'react'
import Header from './ecomponent/Header'
import {useState} from 'react';
import './App.css'
import ProductList from './ecomponent/ProductList';
import Cart from './ecomponent/Cart'
import Counter from './Counter'
//import search from "./ecomponent/search";
import {useEffect} from 'react'

export default function App(){
    
    const[cart,setcart]=useState([]);
    const [totalAmt,setamt]=useState(0);
    const product=[
        {
            id:1,
            name:"Laptop",
            price:50000,
            image:"https://g2u-wp-prod.s3-ap-southeast-2.amazonaws.com/wp-content/uploads/2025/01/shutterstock_2328203513-900x666.jpg"
        },
        {
            id:2,
            name:"Mobile",
            price:23000,
            image:"https://tiimg.tistatic.com/fp/1/007/574/vivo-mobile-phone-7-38mm-ultra-smooth-body-170g-light-2-5d-adjusted-outline-for-a-great-hold-703.jpg"
        },
        {
            id:3,
            name:"Charger",
            price:600,
            image:"https://www.portronics.com/cdn/shop/files/Portronics_Adapto_100_Multiport_100w_Charger_1440x.png?v=1738651493"

        }
    ]

    function addTocart(product)
    {
        setcart([...cart,product]);
        setamt(totalAmt+product.price);
    }

    function removeitem(index,pr)
    {
        const updatecart= cart.filter((_,i)=>i!=index);
        setcart(updatecart);
        setamt(totalAmt-pr);
        
    }

    //const totalAmount=cart.reduce((total,index)=>(total+index.price,0));

    useEffect(()=>{console.log("Welcome"),[]})

    
    return(
        <div className="app">
            
            
            <Header cartcou={cart.length}></Header>
            
            <ProductList products={product} addTocart={addTocart}></ProductList>
            
            <Cart total={totalAmt} cart={cart} product={product} removeitem={removeitem}/>
        
        </div>
        // <>
        // <h1>My App</h1>

        
        // </>
    );
}

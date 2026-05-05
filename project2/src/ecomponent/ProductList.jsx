import React from 'react'
import './ProductList.css'
import PrductCard from "./PrductCard";
import {useState} from 'react';

export default function ProductList({products,addTocart})
{
    const [search,setsearch]=useState("");

    const student=products.filter((products)=>products.name.toLowerCase().includes(search.toLowerCase()));
    return(
        <div>
            <input type="text" placeholder='Enter key to search'
             value={search} 
             onChange={(e)=>setsearch(e.target.value)}/>
            <br />
             {/* <ul>
                {student.map((item,index)=>(<li key={index}>{item}</li>))}
             </ul> */}
            <div className='container'>
            {student.map(product=>
            <PrductCard 
            key={product.id}
            product={product}
            addTocart={addTocart}
            />
            )}
            </div>

        </div>
    );
}
import {useState} from 'react';
export default function Search(){

    const [search,setsearch]=useState("");
    const name=["Dennis", "Richie", "Ram", "Shyam"]

    const student=name.filter((names)=>names.toLowerCase().includes(search.toLowerCase()));

    return(
        <div>
            <h2>Demo to show Search</h2>
            <input type="text" placeholder='Enter key to search'
             value={search} 
             onChange={(e)=>setsearch(e.target.value)}/>

             <ul>
                {student.map((item,index)=>(<li key={index}>{item}</li>))}
             </ul>
        </div>
    )
}
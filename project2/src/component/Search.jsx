import {useState} from 'react';
export default function Search(){

    const [search,setsearch]=useState("");
    const name=["Dennis", "Richie", "Pault", "Eddie"]

    const student=name.filter();

    return(
        <div>
            <h2>Demo to show Search</h2>
            <input type="text" placeholder='Enter key to search'
             value={search} 
             onChange={(e)=>setsearch(e.target.value)}/>
        </div>
    )
}
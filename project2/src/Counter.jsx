import {useState} from 'react' //using hooks -> extension of functionality
import { useEffect } from 'react';
export default function Counter()
{
    const [count, setCount] = useState(0); //state -- count is doctor and setcount is its assistant

    // var count= 0;
    function handleInc(){
        setCount(count=>count+1); //manager-> initial state=> Updates (setter)
        console.log(count) // => (to change state), = (to change value)
    }
    
    function handeleDec(){
        if(count==0){
            alert("Chal Bhag!");
            return;
        }
        setCount(count=>count-1);
        console.log(count)
    }
    
    useEffect(()=>{console.log("Count updated")},[count])

    return(
        <>
            <h1>Counter App</h1>
            <h3>Count = {count}</h3>
            <button onClick={handleInc}> + </button>
            <button onClick={handeleDec}> - </button>
        
        </>
    );
}
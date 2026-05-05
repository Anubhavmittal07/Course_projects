export default function search(){
    return(
        <div>
            <input type="text" placeholder='Enter key to search'
             value={search} 
             onChange={(e)=>setsearch(e.target.value)}/>
        </div>
    );
}
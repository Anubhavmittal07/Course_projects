import "./Register.css"
export default function Register(){
    return(
        <form action="onSubmit">
            <label class='name' id='name'>Name : </label>
            <input type="text" placeholder="username" id='name' required/>
            <br /><br />
            <label >Contact No. : </label>
            <input type="tel" placeholder="mobile number" required />
            <br /><br />
            <button type="submit">Submit</button><br />
        </form>
    )
}
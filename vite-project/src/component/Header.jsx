import './Header.css'
export default function Header(props) //destructuring of the props
{
    return(
        <>
        <h1>{props.title}</h1>
        <h2>{props.color}</h2>

        <nav className='nav'>
            <a href="#">Home </a>
            <a href="#">Contact </a>
            <a href="#">Next_Page</a>
        </nav>
        </>
    )
    
}
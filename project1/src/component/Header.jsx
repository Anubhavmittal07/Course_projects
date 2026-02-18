import './Header.css'
export default function Header({title,color,year,card}) //destructuring of the props
{
    return(
        <>
        <h1>{title}</h1>
        <h2>{color}</h2>

        <nav className='nav'>
            <a href="#">Home </a>
            <a href="#">Contact </a>
            <a href="#">Next_Page</a>
        </nav>
        </>
    )
    
}
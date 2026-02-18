import './Footer.css';
export default function Footer(props){
    
    return(
        <p>{props.year[1]} {props.company.location}</p>
    )
}
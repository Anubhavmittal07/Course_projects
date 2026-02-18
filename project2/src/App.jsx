// import Usercard from "./component/Usercard"
// import Wrapper from "./component/Wrapper"
import EventToDo from './component/EventToDo'
import Counter from './Counter'
import './App.css'

export default function App(){
    // const users=[{name:"Virat Kohli", role:"Batsman", country:"Bharat"},
    //    {name:"R. Jadeja", role:"All-Rounder", country:"Bharat"}
    // ]

    return(
        <div>
            {/* <h1>User DashBoard</h1>
            <Wrapper title="User List">
               { users.map((data) => (<Usercard data={data}/>))}

            </Wrapper>
            <Wrapper title="Product List">

            </Wrapper> */}

            <EventToDo></EventToDo>
            {/* <Counter></Counter> */}
        </div>

    )
}

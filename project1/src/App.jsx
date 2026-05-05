import {BrowserRouter,Routes,Route,Router} from "react-router-dom"
import About from './component/About'
import Home from './component/Home'
import Navbar from './component/Navbar'
import Details from './component/Details'

//import './App.css'
// import Header from'./component/Header.jsx'
// import Footer from'./component/Footer.jsx'
// import Register from'./component/Register.jsx'
// function App() {
//   const y=[2024, 2025, 2026];
//   const c={name:"KIET", location:"Ghaziabad", estyear:1998};
//   return (
//     <>
//     <Header title="My First React App" color="red"/> {/*calling of components*/}
//     <Header title="Lets Explore FSD Together"/>
//     <h2>Welcome to my react application</h2>
//     <card>
//       <h3>Hello Everyone, this is the children demo</h3>
//       <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ratione voluptas quisquam nobis maiores soluta, at earum voluptatum dicta amet cupiditate.</p>
//     </card>
//     <Register></Register>
//     <Footer year={y} company={c}/>
//     </>
//   )
// }

const App=()=>{
  return(
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/Home" element={<Home/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/details/:id" element={<Details/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App;

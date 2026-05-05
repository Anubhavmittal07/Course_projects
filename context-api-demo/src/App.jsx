import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {useContext} from 'react'
import { GlobalContext, UserContext, LangContext } from './context'
import Appprovider from './Appprovider'

function App() {
  // const {theme,toggleTheme}=useContext(ThemeContext);
  // const {user,setuser}=useContext(UserContext);
  // const {lang,setlang}=useContext(LangContext);

  const {state,dispatch}=useContext(GlobalContext);
  const {theme,user,lang}=state;
  
  return (
    <div style={{background:theme==="light"?"#fff":"#333"}}>
      <p>Default Theme : {theme}</p>
      <p>Default User : {user.name}</p>
      <p>Default Lang : {lang}</p>
      <br />
      <button onClick={()=>dispatch({type:"TOGGLE_THEME"})}>ThemeChange</button>
      <button onClick={()=>dispatch({type:"USE_LANG"})}>en</button>
      <button onClick={()=>dispatch({type:"USE_LANG"})}>fr</button>
    </div>
  )
}

export default App

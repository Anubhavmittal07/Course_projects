import { useContext, useReducer } from "react"//no need with reducer
import { ThemeContext,UserContext, LangContext, GlobalContext } from "./context"

function reducer(state, action){
    switch(action.type){
        case "TOGGLE_THEME":
            return{...state,
                theme:state.theme==="light"?"dark":"light",
            }

        case "SET_USER":
            return{...state,
                user:action.payload,
            }

        case "SET_LANG":
            return{...state,
                lang:action.payload,
            }

        default:
            return state;
    }
}
const Appprovider=({children})=>{
/*
//updated with reducer
    //1.create common state object*/
    const initialState={
        theme:"light",
        user:{name:"Guest"},
        lang:"en"
    }
/*
    const [theme,settheme]=useState("light");
    const [user,setuser]=useState({name:"guest"})
    const [lang,setlang]=useState("en")
*/
//create single state object
    const [state,dispatch]=useReducer(reducer,initialState);

    

    // const toggleTheme=(prev)=>{
    //     if(prev=="light"){
    //         settheme("dark");
    //     }
    //     else{
    //         settheme("light");
    //     }
        
    // }
    
    return(
// context ko as a tag use karna
    // <ThemeContext.Provider value={{state,dispatch}}>
    //     <UserContext.Provider value={{state,dispatch}}>
    //         <LangContext.Provider value={{state,dispatch}}>
    //             {children}
    //         </LangContext.Provider>
    //     </UserContext.Provider>
    // </ThemeContext.Provider>
    <GlobalContext.Provider value={{state,dispatch}}>
        {children}
    </GlobalContext.Provider>
    )
}
export default Appprovider
import { createContext, useContext,useState } from "react";

// step 1 done 
const AppNameContext=createContext();

// create provider using provider 
const AppNameProvider = ({children})=>{
    const [theme,setTheme] = useState('dark')
    return (
        <AppNameContext.Provider value={{theme,setTheme}}>
            {children}
        </AppNameContext.Provider>
    )
}

export {AppNameContext,AppNameProvider}
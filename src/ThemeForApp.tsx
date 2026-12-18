import { useContext, useEffect, useState, type ReactNode } from "react";
import { createContext } from "react";

interface ThemecontextType {
    isLight: boolean;
    toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemecontextType | undefined>(undefined)

interface ThemeProviderProps {
    children: ReactNode
}

export const useTheme = () => {
    const theContext = useContext(ThemeContext)

    if(!theContext) {
        throw new Error("useTheme should be only in ThemeContext")
    }
    return theContext
}

export const ThemeProvider = ({children}: ThemeProviderProps) => {
    const [isLight, setIsLight] = useState<boolean>(() => {
        const savedBool = localStorage.getItem('app_is_light');

        if(savedBool === null) {
            return false
        }
        return savedBool === "true"
    })

    useEffect(() => {
        localStorage.setItem("app_is_light", String(isLight))
    },[isLight])

    const toggleTheme = () => {
        setIsLight((prev) => (!prev))
    }

    return(
        <ThemeContext.Provider value={{isLight, toggleTheme}}>
            <div className={`min-h-screen ${isLight ? 'bg-cyan-100' : 'bg-zinc-950'}`}>
                {children}
            </div>
        </ThemeContext.Provider>
    )
}
"use client"
import { createContext, useState, useContext } from "react";
import { MainGameContextType } from "@/app/types/mainGameContext";

const MainGameContext = createContext<MainGameContextType | undefined>(undefined);

export const MainGameContextProvider = ({ children }: { children: React.ReactNode }) => {
    const [bullets, setBullets] = useState<number>(1);
    const contextValue: MainGameContextType = {
        bullets,
        setBullets
    }
    return (
        <MainGameContext.Provider value={contextValue}>
            {children}
        </MainGameContext.Provider>
    )
}


export const useMainGameContext = () => {
    const context = useContext(MainGameContext);
    if (!context) {
        throw new Error("useMainGameContext must be used within a MainGameContextProvider");
    }
    return context;
}
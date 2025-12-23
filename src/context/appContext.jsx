import { Children, createContext } from "react";
export const AppContext = createContext();
export const AppContextProvider = ({ children }) => {
    const value = {
        a: "Value A",
        b: "Value B",
        c: "Value C",
        d: "Value D",
        e: "Value E",
        f: "Value F",
    };
    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};
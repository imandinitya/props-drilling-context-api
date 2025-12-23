import { AppContextProvider } from "../context/appContext";
import Component2 from "./component2";
 const Component1 = () => {
    return(
    <AppContextProvider>
        <Component2 />
    </AppContextProvider>
    );
 };

    export default Component1;

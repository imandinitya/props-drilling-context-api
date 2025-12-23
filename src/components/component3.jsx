import{ useContext } from "react";
import { AppContext } from "../context/appContext";
import Component4 from "./component4";
    const Component3 = () => {
        const { a, b} = useContext(AppContext);
        return (
            <div>
                <h4>this is prop a : {a}</h4>
                <h4>this is prop b : {b}</h4>
                <Component4 />
            </div>
        );
    };

export default Component3;
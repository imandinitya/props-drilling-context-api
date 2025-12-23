import { useContext } from "react";
import { AppContext } from "../context/appContext";
import Component6 from "./component6";
    const Component5 = () => {
        const { f } = useContext(AppContext);
        return (
            <div>
                <h4>this is prop f : {f}</h4>
                <Component6 />
            </div>
        );
    };
export default Component5;
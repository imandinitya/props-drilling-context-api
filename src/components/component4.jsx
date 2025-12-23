import{useContext} from "react";
import { AppContext } from "../context/appContext";
import Component5 from "./component5";
    const Component4 = () => {
        const { c, d } = useContext(AppContext);
        return (
            <div>
                <h4>this is prop c : {c}</h4>
                <h4>this is prop d : {d}</h4>
                <Component5 />
            </div>
        );
    };
export default Component4;

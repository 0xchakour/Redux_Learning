import { Affichage } from "./middleware/thunk/Affichage";
import { test } from "./middleware/thunk/store";
import { Provider } from "react-redux";

export const Thunk=()=>{
    return (
        <Provider store={test}>
            <Affichage/>
        </Provider>
    )
}
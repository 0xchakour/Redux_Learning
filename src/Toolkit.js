import React from "react";
import { Provider } from "react-redux";
import { store } from "./toolkit/Store";
import App from "./toolkit/Affichage";

export default function Toolkit() {
    return (
        <Provider store={store}>
            <App />
        </Provider>
    );
}

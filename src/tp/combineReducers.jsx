import { combineReducers, createStore } from "redux";
import { composeWithDevTools } from "@redux-devtools/extension";
import { ReducerClient } from "./Client/ReducerClient";
import { ReducerProduct } from "./product/ReducerProduct";

const root = combineReducers({
    Client: ReducerClient,
    Product: ReducerProduct
});

export const store = createStore(root, composeWithDevTools());
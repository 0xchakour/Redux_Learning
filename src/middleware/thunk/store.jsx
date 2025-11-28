import { createStore, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import { Reducer } from "./Reducer";
import logger from "redux-logger";

export const test = createStore(Reducer, applyMiddleware(thunk,logger))

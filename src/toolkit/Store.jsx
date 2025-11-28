import { configureStore } from "@reduxjs/toolkit";
import R from "./CounterSlice";

export const store = configureStore({
    reducer: {
        counter: R
    }
});

import { BUY_CAKE, BUY_ICE_CREAM } from "./Actions";
import { produce } from "immer";


const debut = {
    buy1: 10,
    buy2: 10
}

export const Reducer = (state = debut, action) => {
    return produce(state, draft => {
        switch (action.type) {
            case BUY_CAKE:
                draft.buy1 -= 1
                break;
            case BUY_ICE_CREAM:
                draft.buy2 -= 1
                break;

        }
    })
}
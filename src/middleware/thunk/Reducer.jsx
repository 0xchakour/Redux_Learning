import { SUCCES_REQUETTE } from "./Action"
import { CAS_ERROR } from "./Action"
import { AVANT_REQUETTE } from "./Action"
import { produce } from "immer"
const debut={
    users:[],
    lodding:false,
    error:null
}

export const Reducer=(state=debut,action)=>{
    return produce(state,draft=>{
        switch(action.type){
            case AVANT_REQUETTE:
                draft.lodding=true;
                draft.users=[];
                draft.error=null
                break;
            case SUCCES_REQUETTE:
                draft.users=action.payload;
                draft.lodding=false;
                draft.error=null;
                break;
            case CAS_ERROR:
                draft.error=action.payload
                draft.lodding=false;
                draft.users=[];
                break;
            default:
                break;
        }
    })
}
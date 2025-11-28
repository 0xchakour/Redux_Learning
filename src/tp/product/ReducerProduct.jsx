import { Ajouter_Product, Delete_Product, Trouver_Product } from "../Actions";
import { produce } from "immer";

export const debut = {
    Product: [],
    Search: [],
    error: '',
    id: 0
}

export const ReducerProduct = (state = debut, Action) => {
    // avec immer

    return produce(state, draft => {
        switch (Action.type) {
            case Ajouter_Product:
                draft.id = state.id + 1
                draft.Product.push({ ...Action.payload, id: draft.id })
                draft.Search = []
                draft.error = ''
                break;
            case Trouver_Product:
                if (!Action.payload || Action.payload.trim() === '') {
                    draft.Search = [];
                    draft.error = 'Champ vide ! Veuillez saisir un produit !'
                } else {
                    const search = Action.payload.toLowerCase().trim();
                    const Filter = draft.Product.filter(c => c.name.toLowerCase().trim()===search);
                    if (Filter.length === 0) {
                        draft.Search = [];
                        draft.error = "Aucune prosuit avec ce name !";
                    } else {
                        draft.Search = Filter;
                        draft.error = "";
                    }
                }
                break;
            case Delete_Product:
                const del = draft.Product.filter((d) => d.id !== Action.payload)
                draft.Product = del
                draft.Search = []
                draft.error = ''
                break;
        }
    })

    // sans immer

    // switch(Action.type){
    // case Ajouter_Product:
    //     const nouvelle_produit={...Action.payload,id:state.id+1}// ou bien crypto.randomUUID() ou bien Date.now()
    //     const Update=[...state.Product,nouvelle_produit]
    //     return{
    //         ...state,
    //         Product:Update,
    //         Search:[],
    //         error:''
    //     }
    // case Delete_Product:
    //     const del=state.Product.filter((f)=>f.id!==Action.payload)
    //     return{
    //         ...state,
    //         Search:[],
    //         Product:del,
    //         error:''
    //     }
    // case Trouver_Product:
    //     const find=state.Product.filter((f)=>{
    //        return f.name.toLowerCase().includes(Action.payload.toLowerCase().trim());
    //     })
    //     return{
    //         ...state,
    //         Product:[],
    //         Search:find,
    //         error:''
    //     }
    // default:
    //     return state;
    // }
}
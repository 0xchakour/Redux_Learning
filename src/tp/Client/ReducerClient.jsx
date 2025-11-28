import { produce } from "immer";
import { Trouver_Client, Ajouter_Client, Delete_Client } from "../Actions";

export const InitialState = {
    Client: [],
    Find: [],
    error: ''
}

export const ReducerClient = (state = InitialState, Action) => {

    //avec immer
    return produce(state, draft => {
        switch (Action.type) {
            case Ajouter_Client:
                draft.Client.push(Action.payload);
                draft.Find = [];
                draft.error = '';
                break;

            case Trouver_Client:
                if (!Action.payload || Action.payload.trim() === '') {
                    draft.Find = [];
                    draft.error = 'Champ vide ! Veuillez saisir un email !'
                } else {
                    const search = Action.payload.toLowerCase().trim();
                    const Filter = draft.Client.filter( c => c.email.toLowerCase().trim()===search);
                    if (Filter.length === 0) {
                        draft.Find = [];
                        draft.error = "Aucune personne avec cet email !";
                    } else {
                        draft.Find = Filter;
                        draft.error = "";
                    }
                }
                break;

            case Delete_Client:
                const del = draft.Client.filter((d) => (d.email !== Action.payload))
                draft.Client = del;
                draft.Find = [];
                draft.error = '';
                break;

            default:
                break;
        }
    })

    // sans immer
    // switch (Action.type) {

    //     case Ajouter_Client:
    //         const update = [...state.Client, Action.payload];
    //         return {
    //             ...state,
    //             Client: update,
    //             Find: [],
    //             error: ''
    //         }

    //     case Trouver_Client:
    //         if (!Action.payload) {
    //             return {
    //                 ...state,
    //                 Find: [],
    //                 error: "Champ vide ! Veuillez saisir un email"
    //             }
    //         }

    //         const Filter = state.Client.filter((a) => {
    //             return a.email.toLowerCase().includes(Action.payload.toLowerCase().trim())
    //         })

    //         if (Filter.length === 0) {
    //             return {
    //                 ...state,
    //                 Find: [],
    //                 error: 'Aucune personne avec cet email !'
    //             }
    //         }
    //         return {
    //             ...state,
    //             Find: Filter,
    //             error: ''
    //         }
    //     case Delete_Client:
    //         const Del = state.Client.filter((client) => {
    //             return client.email !== Action.payload
    //         })
    //         return {
    //             ...state,
    //             Client: Del,
    //             Find: [],
    //             error: ''
    //         }
    //     default:
    //         return state
    // }
}
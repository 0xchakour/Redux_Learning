import { useDispatch,useSelector } from "react-redux";
import { Allusers } from "./Action";
import { useEffect } from "react";


export const Affichage=()=>{
    const {users,lodding,error}=useSelector((state)=>state);
    const dispatch=useDispatch();

    useEffect(()=>{
        dispatch(Allusers())
    },[])

    if(lodding){
        return <p>les donner au cors de chargement....</p>
    }
    if(error){
        return <p>error!: {error}</p>
    }
    if(users && users.length > 0){
        return (
            <div>
                <h1>Liste des utilisateur  </h1><br/>
                {users.map((p)=>(<p key ={p.id}>id: {p.id} -- title: {p.title}</p>))}
            </div>
        )
    }
    
    return null;
}
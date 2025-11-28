import { useDispatch } from "react-redux";
import { useState } from "react";
import { Add_Product } from "../Actions";


export default function Ajouter_Product(){

    const dispatch=useDispatch();
    const [name,setname]=useState();
    const [quentite,setquentite]=useState();

    const HandelSubmit=(e)=>{
        e.preventDefault();
        dispatch(Add_Product(name,quentite))
        setname('');
        setquentite('')
    }

    return(
        <div className="form-container">
            <form className="add-client-form" onSubmit={HandelSubmit}>
                <h2 className="form-title">Ajouter un produite</h2>
                <div className="form-group">
                    <label htmlFor="name">Nom:</label>
                    <input 
                        id="name"
                        type='text' 
                        value={name} 
                        onChange={(e)=>setname(e.target.value)}
                        placeholder="Entrez le nom du produite"
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="Quentite">Quentite:</label>
                    <input 
                        id="Quentite"
                        type='text' 
                        value={quentite} 
                        onChange={(e)=>setquentite(e.target.value)}
                        placeholder="Entrez la quentite de produite "
                        required
                    />
                </div>
                <button type="submit" className="submit-btn">Ajouter</button>
            </form>
        </div>
    )

}
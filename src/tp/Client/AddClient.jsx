import { useState } from "react";
import { useDispatch } from "react-redux";
import { Add } from "../Actions";

export default function AddClient() {

    const [name, setname] = useState('');
    const [email, setemail] = useState('');
    const Dispatch = useDispatch();

    const HandelSubmit = (e) => {
        e.preventDefault();
        Dispatch(Add(name,email));
        setname('');
        setemail('');

    }
    return (
        <div className="form-container">
            <form className="add-client-form" onSubmit={HandelSubmit}>
                <h2 className="form-title">Ajouter un Client</h2>
                <div className="form-group">
                    <label htmlFor="name">Nom:</label>
                    <input 
                        id="name"
                        type='text' 
                        value={name} 
                        onChange={(e)=>setname(e.target.value)}
                        placeholder="Entrez le nom du client"
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input 
                        id="email"
                        type='email' 
                        value={email} 
                        onChange={(e)=>setemail(e.target.value)}
                        placeholder="Entrez l'email du client"
                        required
                    />
                </div>
                <button type="submit" className="submit-btn">Ajouter</button>
            </form>
        </div>
    )
}
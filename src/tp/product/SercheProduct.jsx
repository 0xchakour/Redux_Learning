import { useSelector,useDispatch } from "react-redux";
import { Find_Product } from "../Actions";
import { useState } from "react";
import { selectProductSearchResults, selectProductError } from "./selectors";


export default function SearchProduit(){
  
    const dispatch=useDispatch();
    const Find=useSelector(selectProductSearchResults)
    const error=useSelector(selectProductError)
    const [valeur,setvaleur]= useState('');


    const HandleSubmit=()=>{
        dispatch(Find_Product(valeur))
    }

    return(
        <div className="search-container">
          <h1 className="search-title">Rechercher Un  Produit</h1>
          <div className="search-input-container">
            <input 
              type="text" 
              className="search-input"
              placeholder="Entrez un email à rechercher..."
              value={valeur}
              onChange={(e) => setvaleur(e.target.value)}
            />
            <button onClick={HandleSubmit} className="delete-btn" >Search</button>
          </div>
          {error && <p className="error-message">{error}</p>}
          <div className="results-container">
            {Find.length > 0 ? (
              <ul className="results-list">
                {Find.map((c,index)=>(
                  <li key={index}>
                    <span className="client-name"><strong>name</strong>  : {c.name}</span>
                    <span className="client-separator">--</span>
                    <span className="client-email"><strong>quentite</strong> : {c.quentite}</span>
                  </li>
                ))}
              </ul>
            ) : !error && (
              <div className="empty-results">
                Aucun résultat à afficher
              </div>
            )}
          </div>
        </div>
      ) 
}
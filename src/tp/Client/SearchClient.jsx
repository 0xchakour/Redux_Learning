import React, { useState } from "react";
import { useDispatch,useSelector } from "react-redux";
import { Find } from "../Actions";
import { selectClientSearchResults, selectClientError } from "./selectors";


const SearchClient=()=>{
    const dispatch =useDispatch();
    const filter=useSelector(selectClientSearchResults);
    const error=useSelector(selectClientError)
    const [searchValue, setSearchValue] = useState("");

    const HandleSubmit=(e)=>{
        e.preventDefault();
        dispatch(Find(searchValue))
    }

  return(
    <div className="search-container">
      <h1 className="search-title">Rechercher Un  Client</h1>
      <div className="search-input-container">
        <input 
          type="text" 
          className="search-input"
          placeholder="Entrez un email à rechercher..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
        <button onClick={HandleSubmit} className="delete-btn" >Search</button>
      </div>
      {error && <p className="error-message">{error}</p>}
      <div className="results-container">
        {filter.length > 0 ? (
          <ul className="results-list">
            {filter.map((c,index)=>(
              <li key={index}>
                <span className="client-name"><strong>name</strong>  : {c.name}</span>
                <span className="client-separator">--</span>
                <span className="client-email"><strong>email</strong> : {c.email}</span>
              </li>
            ))}
          </ul>
        ) : !error && (
          <div className="empty-results">
            Aucun résultat à afficher
          </div >
        )}
      </div>
    </div>
  ) 
}
export default SearchClient;


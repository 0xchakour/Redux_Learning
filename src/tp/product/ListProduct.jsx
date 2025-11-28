import { useSelector,useDispatch } from "react-redux";
import { Delete_Productt } from "../Actions";
import { selectProducts } from "./selectors";



export default function ListProduit(){
    const tabproduit=useSelector(selectProducts);
    const dispatch=useDispatch();

    const Handelsubmit=(id)=>{
        dispatch(Delete_Productt(id))
        
    }

    return (
        <div className="list-container">
            <h2 className="list-title">Liste des Produits</h2>
            {tabproduit.length === 0 ? (
                <p className="empty-message">Aucun Produit ajouté pour le moment</p>
            ) : (
                <table className="clients-table">
                    <thead>
                        <tr>
                            <th>Nom</th>
                            <th>Quentite</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            tabproduit.map((p, index) => {
                                return (
                                    <tr key={index}>
                                        <td>{p.name}</td>
                                        <td>{p.quentite}</td>
                                        <td>
                                            <button className="delete-btn" onClick={() => Handelsubmit(p.id)}>Supprimer</button>
                                        </td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table>
            )}
        </div>

    )
}
import { useSelector, useDispatch } from "react-redux";
import { Delete } from "../Actions";
import { selectClients } from "./selectors";


export default function ListClient() {
    const TabClients = useSelector(selectClients)

    const dispatch = useDispatch();

    const Handelsubmit = (email) => {
        dispatch(Delete(email))
    }


    return (
        <div className="list-container">
            <h2 className="list-title">Liste des Clients</h2>
            {TabClients.length === 0 ? (
                <p className="empty-message">Aucun client ajouté pour le moment</p>
            ) : (
                <table className="clients-table">
                    <thead>
                        <tr>
                            <th>Nom</th>
                            <th>Email</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            TabClients.map((p, index) => {
                                return (
                                    <tr key={index}>
                                        <td>{p.name}</td>
                                        <td>{p.email}</td>
                                        <td>
                                            <button className="delete-btn" onClick={() => Handelsubmit(p.email)}>Supprimer</button>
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

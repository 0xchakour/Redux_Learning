// Action de Client :
export const Ajouter_Client='Add_Client';
export const Trouver_Client='Find_Client';
export const Delete_Client='Delete_Client';


export const Add = (name, email) =>(
    { type: Ajouter_Client, payload: { name, email } }
);
export const Find=(email)=> (
    {type:Trouver_Client,payload:email}
);
export const Delete=(email)=>(
    {type:Delete_Client,payload:email}
);

// Action de Product :
export const Ajouter_Product='Add_Product';
export const Trouver_Product='Find_Product';
export const Delete_Product='Delete_Product';

export const Add_Product=(name,quentite)=>(
    {type:Ajouter_Product,payload: {name,quentite}}
)
export const Find_Product=(name)=>(
    {type:Trouver_Product,payload:name}
)
export const Delete_Productt=(id)=>(
    {type:Delete_Product,payload:id}
)



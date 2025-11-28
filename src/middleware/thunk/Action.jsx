export const AVANT_REQUETTE='AVANT_REQUETTE';
export const SUCCES_REQUETTE='SUCCES_REQUETTE';
export const CAS_ERROR ='CAS_ERROR';


export const Allusers=()=>{
    return async(dispatch)=>{
        dispatch({type:AVANT_REQUETTE})
        try{
            const reponse=await fetch('https://jsonplaceholder.typicode.com/todos')
            const data=await reponse.json();
            dispatch({type:SUCCES_REQUETTE,payload:data})
        }catch(error){
            dispatch({type:CAS_ERROR,payload:error.message})
        }
    }
}

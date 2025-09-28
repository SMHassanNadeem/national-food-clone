import { useEffect, useState } from "react";
export default function useFetch(url,options={}){
    const [data,setData] = useState(null)
    const [loading,setLoading] = useState(true)
    async function fetchData() {
        try{
            const data = await fetch(url,{...options})
            const res  = await data.json()
            setData(res)
            setLoading(false)
        }
        catch(error){
            console.log(error);
        }
    }

    useEffect(()=>{
        fetchData()
    },[url])

    return{
        data,
        loading
    }
}
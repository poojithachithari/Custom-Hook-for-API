import { useEffect, useState , useCallback } from "react"

const useFetch = (url)=>{
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null)

    const fetchData = useCallback( ()=>{
        setLoading(true);
        fetch(url)
        .then(response =>{
            if(!response.ok){
                throw new Error("Something went Wrong")
            }return response.json()
        })
        .then(data => {
            setData(data)
            setLoading(false)
        })
        .catch(error => {
            setError(error)
            setLoading(false)
        })

    },[url])

    useEffect(()=>{
        fetchData()
    },[fetchData])

    return ({data,loading,error})
}

export default useFetch;
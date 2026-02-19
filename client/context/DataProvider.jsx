import { use } from "react";
import { useEffect } from "react";
import { createContext, useState } from "react";

const DataContext = createContext();

 function DataProvider({ children }) {    
    // const getData = async () => {
    //     return await fetch('http://localhost:3020/dataset')
    //     .then(response => {
    //         if (!response.ok) {
    //             throw new Error(`Erreur : ${response.status}`);
    //         }
    //         return response.json();
    //     })
    //     .catch(error => {
    //         console.error("Erreur fetch :", error.message);
    //         return [];
    //     });

    //     try {
    //         const response =  fetch('http://localhost:3020/dataset');
    //         if (!response.ok) {
    //             throw new Error(`Erreur : ${response.status}`);
    //         }
    //         const data =  response.json();
    //         return data;
    //     } catch (error) {
    //         console.error("Erreur fetch :", error.message);
    //         return [];
    //     }

    // }

    // useEffect(() => {
    //     getData();
    // }, )

    // const result = await getData();
    // console.log(result); 

    //     console.log(getData())

    // datewithe use effect

    const [data, setData] = useState([]);
    
    useEffect(() => {
        async function doFetch() {
            const res = await fetch('http://localhost:3020/dataset');
            const result = await res.json();
            setData(result.data);
        };
        doFetch()
    }, [])

    return (
        <DataContext.Provider value={{ data, setData }}>
        {children}
        </DataContext.Provider>
    );
    }

export { DataContext, DataProvider };   
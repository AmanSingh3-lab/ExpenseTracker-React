import { useState, useEffect } from "react";

import React from 'react'

    export default function 
    useLocalStorage(key, initialValue){
        const [value, setValue]  = useState(()=>{
            const data = localStorage.getItem(key);

            try{
                return data? JSON.parse(data): initialValue;
            }catch{
                return initialValue;
            }
        })
           useEffect(()=>{
        localStorage.setItem(key, JSON.stringify(value));
    },[key, value]);

    return [value, setValue]
    }

 


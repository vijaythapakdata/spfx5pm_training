import { PrimaryButton } from '@fluentui/react';
import * as React from 'react';
import { useState,useCallback } from 'react';

const UseCallbackHooks:React.FC<{}>=()=>{
    const [count,setCount]=useState<number>(0);

    const handleClick=useCallback(()=>{
        console.log("Button clicked");
        setCount(prev=>prev+1);
    },[])
    return(
        <>
        <p>You clicked {count} times</p>
        <PrimaryButton
        text='Count'
        onClick={handleClick}
        />
        </>
    )
}
export default UseCallbackHooks
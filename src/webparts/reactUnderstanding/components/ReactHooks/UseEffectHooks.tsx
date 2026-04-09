import { PrimaryButton } from '@fluentui/react';
import * as React from 'react';
import { useState ,useEffect} from 'react';

const UseEffectHooks:React.FC<{}>=()=>{
    const [count,setCount]=useState<number>(0);

useEffect(()=>{
    console.log("useEffect called");
},[count])
    return(
        <>
        <p>You clicked {count} times</p>
        <PrimaryButton
        text='Count'
        onClick={()=>setCount(count+1)}
        />
        </>
    )
}
export default UseEffectHooks
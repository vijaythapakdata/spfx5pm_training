import { PrimaryButton } from '@fluentui/react';
import * as React from 'react';
import { useState } from 'react';

const UseStateHooks:React.FC<{}>=()=>{
    const [count,setCount]=useState<number>(0);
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
export default UseStateHooks
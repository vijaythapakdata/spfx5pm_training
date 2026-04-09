import { PrimaryButton } from '@fluentui/react';
import * as React from 'react';
import { useState,useMemo} from 'react';

const UseMemoHooks:React.FC<{}>=()=>{
    const [count,setCount]=useState<number>(0);

    const Calculatedvalues=useMemo(()=>{
        console.log("Button clicked");
      return count*4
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
export default UseMemoHooks